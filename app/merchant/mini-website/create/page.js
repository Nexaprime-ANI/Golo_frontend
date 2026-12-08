"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

import MerchantNavbar from "../../MerchantNavbar";
import MerchantFooter from "../../MerchantFooter";
import { getTemplatePreviewData } from "../../templates/components/templatesPreviewConfig";
import {
  getTemplateFormDefaults,
  loadTemplateDraft,
  saveTemplateDraft,
  resolveBusinessImagesForTemplate,
  resolveProductsForTemplate,
} from "../../templates/utils/templateBrandingDefaults";

import FormSidebar, { FORM_STEPS } from "./components/FormSidebar";
import FormNavigationButtons from "./components/FormNavigationButtons";
import Step1BusinessInfo from "./components/Step1BusinessInfo";
import Step2BrandingImages from "./components/Step2BrandingImages";
import Step3SocialMedia from "./components/Step3SocialMedia";
import Step4ProductsServices from "./components/Step4ProductsServices";
import StepTemplateCustomization from "./components/StepTemplateCustomization";
import Step6WebsiteDomain from "./components/Step6WebsiteDomain";
import PreviewSubmissionModal from "./components/PreviewSubmissionModal";

/**
 * Inner component wrapped in Suspense for useSearchParams
 */
function CreateWebsiteForm() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const templateParam = searchParams.get("template") || "template1";
  const stepParam = parseInt(searchParams.get("step") || "1", 10);

  const [currentStep, setCurrentStep] = useState(
    stepParam >= 1 && stepParam <= FORM_STEPS.length ? stepParam : 1
  );
  const [completedSteps, setCompletedSteps] = useState(() => {
    if (stepParam > 1) {
      return Array.from({ length: stepParam - 1 }, (_, i) => i + 1);
    }
    return [];
  });
  const [selectedTemplate, setSelectedTemplate] = useState(() =>
    getTemplatePreviewData(templateParam)
  );

  // Form State (initialized dynamically per selected template)
  const [formData, setFormData] = useState(() =>
    getTemplateFormDefaults(templateParam)
  );

  const [errors, setErrors] = useState({});
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  // Load saved draft isolated to the active template
  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        const explicitTemplateParam = searchParams.get("template");
        let activeTemplateId = explicitTemplateParam || "template1";

        if (explicitTemplateParam) {
          const t = getTemplatePreviewData(explicitTemplateParam);
          if (t) {
            setSelectedTemplate(t);
            try {
              localStorage.setItem("selected_template", JSON.stringify(t));
            } catch {}
          }
        } else {
          const storedTemplate = localStorage.getItem("selected_template");
          if (storedTemplate) {
            const parsedTemplate = JSON.parse(storedTemplate);
            if (parsedTemplate && parsedTemplate.id) {
              setSelectedTemplate(parsedTemplate);
              activeTemplateId = parsedTemplate.id;
            }
          }
        }

        const freshDefaults = getTemplateFormDefaults(activeTemplateId);
        const savedDraft = loadTemplateDraft(activeTemplateId);

        if (savedDraft) {
          setFormData({
            ...freshDefaults,
            ...savedDraft,
            _templateId: activeTemplateId,
            businessImages: resolveBusinessImagesForTemplate(
              activeTemplateId,
              savedDraft.businessImages
            ),
            products: resolveProductsForTemplate(
              activeTemplateId,
              savedDraft.products
            ),
            templateCustomization: {
              ...freshDefaults.templateCustomization,
              ...(savedDraft.templateCustomization || {}),
            },
          });
        } else {
          setFormData(freshDefaults);
        }
      } catch (err) {
        console.warn("Failed restoring form state:", err);
      }
    }
  }, [searchParams]);

  // Update Form Data (saved strictly under the active template's draft key)
  const handleDataChange = (updates) => {
    const activeTemplateId =
      selectedTemplate?.id || searchParams.get("template") || "template1";
    setFormData((prev) => {
      const nextData = { ...prev, ...updates, _templateId: activeTemplateId };
      saveTemplateDraft(activeTemplateId, nextData);
      return nextData;
    });

    // Clear validation errors on edited fields
    const updatedKeys = Object.keys(updates);
    if (updatedKeys.some((k) => errors[k])) {
      setErrors((prevErr) => {
        const nextErr = { ...prevErr };
        updatedKeys.forEach((k) => delete nextErr[k]);
        return nextErr;
      });
    }
  };

  // Pure validator to check if a step is complete without mutating errors state
  const checkStepValidity = (stepNumber, data = formData) => {
    if (stepNumber === 1) {
      if (!data.businessName?.trim()) return false;
      if (!data.category?.trim()) return false;
      if (!data.businessDescription?.trim() || data.businessDescription.trim().length < 10) return false;
      if (!data.contactNumber?.trim()) return false;
      if (!data.whatsappNumber?.trim()) return false;
      if (!data.email?.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) return false;
      if (!data.workingHours?.trim()) return false;
      if (!data.address?.trim()) return false;
      if (!data.location?.trim()) return false;
      return true;
    }
    if (stepNumber === 2) {
      if (data.logoCleared && !data.logoUrl) return false;
      if ((data.businessImages || []).length < 3) return false;
      return true;
    }
    if (stepNumber === 4) {
      if (!data.products || data.products.length === 0) return false;
      return true;
    }
    if (stepNumber === 6) {
      if (!data.subdomain?.trim()) return false;
      return true;
    }
    return true; // Steps 3, 5 are optional or pre-filled with defaults
  };

  // Validation rules per step with error state mutation
  const validateStep = (stepNumber) => {
    const errs = {};

    if (stepNumber === 1) {
      if (!formData.businessName?.trim()) {
        errs.businessName = "Business name is required.";
      }
      if (!formData.category?.trim()) {
        errs.category = "Please select a business category.";
      }
      if (!formData.businessDescription?.trim()) {
        errs.businessDescription = "Business description is required.";
      } else if (formData.businessDescription.trim().length < 10) {
        errs.businessDescription = "Description must be at least 10 characters.";
      }
      if (!formData.contactNumber?.trim()) {
        errs.contactNumber = "Contact number is required.";
      }
      if (!formData.whatsappNumber?.trim()) {
        errs.whatsappNumber = "WhatsApp number is required.";
      }
      if (!formData.email?.trim()) {
        errs.email = "Email address is required.";
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
        errs.email = "Please enter a valid email address.";
      }
      if (!formData.workingHours?.trim()) {
        errs.workingHours = "Working hours are required.";
      }
      if (!formData.address?.trim()) {
        errs.address = "Address is required.";
      }
      if (!formData.location?.trim()) {
        errs.location = "Location (Area, City) is required.";
      }
    }

    if (stepNumber === 2) {
      if (formData.logoCleared && !formData.logoUrl) {
        errs.logo = "Please provide or upload a business logo.";
      }
      if ((formData.businessImages || []).length < 3) {
        errs.businessImages = "Please add at least 3 business images.";
      }
    }

    // Step 3 is optional as per design

    if (stepNumber === 4) {
      if (!formData.products || formData.products.length === 0) {
        errs.products = "Please add at least one product or service.";
      }
    }

    // Step 5: Template Customization (Pre-filled with defaults)

    // Step 6: Website / Domain
    if (stepNumber === 6) {
      if (!formData.subdomain?.trim()) {
        errs.subdomain = "Please enter a store URL slug.";
      }
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  // Navigation handlers
  const handleNext = () => {
    if (currentStep < FORM_STEPS.length) {
      const isValid = validateStep(currentStep);
      if (!isValid) return;

      // Mark current step as completed
      if (!completedSteps.includes(currentStep)) {
        setCompletedSteps((prev) => [...prev, currentStep]);
      }

      const nextStep = currentStep + 1;
      setCurrentStep(nextStep);
      setErrors({});
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      // Final submission on Step 6 ("Preview Website")
      // Validate all required steps: 1 (Business Info), 2 (Branding), 4 (Products), 6 (Domain)
      const requiredSteps = [1, 2, 4, 6];
      for (const stepNum of requiredSteps) {
        const isValid = validateStep(stepNum);
        if (!isValid) {
          // Jump to the first step with validation errors
          setCurrentStep(stepNum);
          window.scrollTo({ top: 0, behavior: "smooth" });
          return;
        }
      }

      // Mark all required steps as completed
      setCompletedSteps((prev) => {
        const updated = new Set([...prev, 1, 2, 4, 6]);
        return Array.from(updated);
      });

      // Save all data and transition to Live Website Preview matching reference UI
      if (typeof window !== "undefined") {
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(formData));
          if (selectedTemplate) {
            localStorage.setItem("selected_template", JSON.stringify(selectedTemplate));
          }
        } catch (e) {
          console.warn("Could not save final form draft:", e);
        }
      }
      router.push(`/merchant/mini-website/preview?template=${selectedTemplate?.id || "template1"}`);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
      setErrors({});
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      // Back to templates
      router.push("/merchant/templates");
    }
  };

  // Free step toggling: allow merchants to jump to any step (1 to 7) at any time
  const handleStepClick = (stepNumber) => {
    if (stepNumber >= 1 && stepNumber <= FORM_STEPS.length) {
      // If current step is valid, mark it completed in progress tracker
      if (checkStepValidity(currentStep, formData)) {
        setCompletedSteps((prev) => (prev.includes(currentStep) ? prev : [...prev, currentStep]));
      }

      // Ensure form state is persisted
      if (typeof window !== "undefined") {
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(formData));
        } catch (e) {}
      }

      setCurrentStep(stepNumber);
      setErrors({});
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const activeStepMeta =
    FORM_STEPS.find((s) => s.step === currentStep) || FORM_STEPS[0];

  return (
    <div className="min-h-screen bg-[#fafbfc] text-gray-900 font-sans selection:bg-emerald-600 selection:text-white flex flex-col justify-between">
      <div>
        <MerchantNavbar isLayoutNavbar={false} />

        <main className="max-w-[1360px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
          {/* Breadcrumb Navigation */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs text-gray-500 font-medium"
          >
            <Link
              href="/merchant/mini-website"
              className="hover:text-gray-900 transition-colors"
            >
              Mini Website
            </Link>
            <ChevronRight size={13} className="text-gray-400 stroke-[2.5]" />
            <button
              type="button"
              onClick={() => handleStepClick(1)}
              className="hover:text-gray-900 transition-colors cursor-pointer"
            >
              Create Website
            </button>
            <ChevronRight size={13} className="text-gray-400 stroke-[2.5]" />
            <span className="text-gray-900 font-bold truncate">
              {activeStepMeta.title}
            </span>
          </nav>

          {/* Page Heading */}
          <div className="space-y-1">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
              Create your website
            </h1>
            <p className="text-xs sm:text-sm text-gray-500 font-normal">
              Fill in your business details. Takes about 10 minutes.
            </p>
          </div>

          {/* Form Layout: Sidebar (Left) + Form Area (Right) */}
          <div className="flex flex-col lg:flex-row items-start gap-6 lg:gap-8 pt-2">
            {/* Left Sticky Sidebar Container */}
            <div className="w-full lg:w-auto lg:sticky lg:top-20 lg:self-start lg:max-h-[calc(100vh-6rem)] lg:overflow-y-auto">
              <FormSidebar
                currentStep={currentStep}
                completedSteps={completedSteps}
                onStepClick={handleStepClick}
                selectedTemplate={selectedTemplate}
                onChangeTemplate={() => router.push("/merchant/templates")}
              />
            </div>

            {/* Right Form Card */}
            <div className="w-full flex-1 min-w-0 bg-white rounded-2xl border border-gray-200/90 shadow-2xs p-5 sm:p-7 md:p-8">
              {currentStep === 1 && (
                <Step1BusinessInfo
                  formData={formData}
                  onChange={handleDataChange}
                  selectedTemplate={selectedTemplate}
                  errors={errors}
                />
              )}

              {currentStep === 2 && (
                <Step2BrandingImages
                  formData={formData}
                  onChange={handleDataChange}
                  selectedTemplate={selectedTemplate}
                  errors={errors}
                />
              )}

              {currentStep === 3 && (
                <Step3SocialMedia
                  formData={formData}
                  onChange={handleDataChange}
                  selectedTemplate={selectedTemplate}
                  errors={errors}
                />
              )}

              {currentStep === 4 && (
                <Step4ProductsServices
                  formData={formData}
                  onChange={handleDataChange}
                  selectedTemplate={selectedTemplate}
                  errors={errors}
                />
              )}

              {currentStep === 5 && (
                <StepTemplateCustomization
                  formData={formData}
                  onChange={handleDataChange}
                  selectedTemplate={selectedTemplate}
                  errors={errors}
                />
              )}

              {currentStep === 6 && (
                <Step6WebsiteDomain
                  formData={formData}
                  onChange={handleDataChange}
                  errors={errors}
                />
              )}

              {/* Bottom Navigation Buttons */}
              <FormNavigationButtons
                currentStep={currentStep}
                totalSteps={FORM_STEPS.length}
                onBack={handleBack}
                onNext={handleNext}
              />
            </div>
          </div>
        </main>
      </div>

      <MerchantFooter />

      {/* Completion & Preview Modal */}
      <PreviewSubmissionModal
        isOpen={showSuccessModal}
        onClose={() => setShowSuccessModal(false)}
        formData={formData}
        selectedTemplate={selectedTemplate}
        onViewPreview={() => {
          setShowSuccessModal(false);
          router.push(
            `/merchant/mini-website/preview?template=${selectedTemplate?.id || "template1"}`
          );
        }}
      />
    </div>
  );
}

export default function MerchantCreateWebsitePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-[#fafbfc]">
          <div className="w-8 h-8 border-3 border-emerald-600 border-t-transparent rounded-full animate-spin" />
        </div>
      }
    >
      <CreateWebsiteForm />
    </Suspense>
  );
}

