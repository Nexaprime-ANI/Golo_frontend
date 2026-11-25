"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

import MerchantNavbar from "../../MerchantNavbar";
import MerchantFooter from "../../MerchantFooter";
import { getTemplatePreviewData } from "../../templates/components/templatesPreviewConfig";

import FormSidebar, { FORM_STEPS } from "./components/FormSidebar";
import FormNavigationButtons from "./components/FormNavigationButtons";
import Step1BusinessInfo from "./components/Step1BusinessInfo";
import Step2BrandingImages from "./components/Step2BrandingImages";
import Step3SocialMedia from "./components/Step3SocialMedia";
import Step4ProductsServices from "./components/Step4ProductsServices";
import Step5OffersDeals from "./components/Step5OffersDeals";
import StepTemplateCustomization from "./components/StepTemplateCustomization";
import Step6WebsiteDomain from "./components/Step6WebsiteDomain";
import PreviewSubmissionModal from "./components/PreviewSubmissionModal";

const STORAGE_KEY = "mini_website_form_draft_v1";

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

  // Form State
  const [formData, setFormData] = useState({
    businessName: "Mahalakshmi Chembers",
    category: "Stationery & Gifts",
    businessDescription:
      "Stationery, art supplies and gifts for students, offices and artists. Trusted in Kolhapur since 2012.",
    contactNumber: "+91 98765 43210",
    whatsappNumber: "+91 98765 43210",
    email: "hello@mahalakshmichembers.in",
    workingHours: "Mon - Sat: 10:00 AM - 8:00 PM",
    address: "124 Market Road, Near Bus Stand, Kolhapur",
    location: "Laxmipuri, Kolhapur",

    // Step 2
    logoUrl: null,
    logoCleared: false,
    logoInitials: "MC",
    bannerUrl: null,
    bannerCleared: false,
    businessImages: [
      { id: "img-1", url: "", type: "stationery-1" },
      { id: "img-2", url: "", type: "stationery-2" },
      { id: "img-3", url: "", type: "stationery-3" },
      { id: "img-4", url: "", type: "stationery-4" },
    ],
    otherImages: [],

    // Step 3
    socialMedia: {
      instagram: "instagram.com/mahalakshmichembers",
      facebook: "facebook.com/mahalakshmichembers",
      youtube: "https://youtube.com/@yourchannel",
      otherLink: "https://www.mahalakshmichembers.in",
      customLinks: [],
    },

    // Step 4
    products: [
      {
        id: "prod-1",
        name: "Pencil Cup Set",
        description: "Desk pencil cup with 6 colour pencils",
        price: "149",
        iconType: "cup",
        imageUrl: null,
      },
      {
        id: "prod-2",
        name: "Premium Notebook",
        description: "A5 hardbound, 200 ruled pages",
        price: "120",
        iconType: "notebook",
        imageUrl: null,
      },
      {
        id: "prod-3",
        name: "Watercolour Palette",
        description: "24-colour set with brush",
        price: "399",
        iconType: "palette",
        imageUrl: null,
      },
    ],

    // Step 5
    offers: [
      {
        id: "off-1",
        title: "Festival Sale",
        description: "Flat 20% off on notebooks and art supplies",
        validity: "Valid till 15 Nov 2026",
        iconType: "tag",
        imageUrl: null,
      },
      {
        id: "off-2",
        title: "Independence Sale",
        description: "Buy 2 get 1 free on all pens and pencils",
        validity: "Valid till 31 Dec 2026",
        iconType: "gift",
        imageUrl: null,
      },
    ],

    // Step 6: Template Customization
    templateCustomization: {
      heroHeadline: "Jumbo Stationary",
      heroBtnText: "Explore All Our Products",
      highlight1Title: "10,000+ Customers",
      highlight1Desc: "Providing reliable products for your everyday needs.",
      highlight2Title: "Best Quality",
      highlight2Desc: "Find all your stationary needs in one place with best quality.",
      storyTitle: "Where Every Cup Tells a Story",
      storyImageUrl: null,
      storyText1:
        "Immerse yourself in our collection and discover the joy of creating your best work with Jumbo Stationary. Let us fuel your creativity. Every product we make is crafted with premium quality materials, and a commitment to excellence.",
      storyText2:
        'When you put pen to paper, it gives you peace of mind. Let your ideas flow freely, with a trusted brand behind you, and a world of imagination ahead. Discover why "Jumbo" is a name you can trust, with quality in your hand.',
      testimonialQuote:
        '"Highly recommended stationary store in town. Best quality products, wide selection, and great service. I\'ve found everything I needed for my artwork!"',
      testimonialImageUrl: null,
    },

    // Step 7: Website / Domain
    domainType: "subdomain",
    subdomain: "mahalakshmi",
    customDomain: "",
  });

  const [errors, setErrors] = useState({});
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  // Load saved draft and template on mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        const savedDraft = localStorage.getItem(STORAGE_KEY);
        if (savedDraft) {
          const parsed = JSON.parse(savedDraft);
          setFormData((prev) => ({
            ...prev,
            ...parsed,
            templateCustomization: {
              ...prev.templateCustomization,
              ...(parsed.templateCustomization || {}),
            },
          }));
        }

        const storedTemplate = localStorage.getItem("selected_template");
        if (storedTemplate) {
          const parsedTemplate = JSON.parse(storedTemplate);
          if (parsedTemplate && parsedTemplate.id) {
            setSelectedTemplate(parsedTemplate);
          }
        } else if (templateParam) {
          const t = getTemplatePreviewData(templateParam);
          if (t) setSelectedTemplate(t);
        }
      } catch (err) {
        console.warn("Failed restoring form draft:", err);
      }
    }
  }, [templateParam]);

  // Sync template attributes if user chose another template
  useEffect(() => {
    if (selectedTemplate) {
      setFormData((prev) => {
        // If untouched or changing template, adopt template title & store name
        const storeName = selectedTemplate.storeName || selectedTemplate.title;
        const sub = (selectedTemplate.domain || "shop.ajubaju.com")
          .replace(".ajubaju.com", "")
          .replace(/[^a-z0-9-]/gi, "")
          .toLowerCase();

        return {
          ...prev,
          businessName: prev.businessName || storeName,
          category: prev.category || selectedTemplate.title,
          subdomain: prev.subdomain || sub,
        };
      });
    }
  }, [selectedTemplate]);

  // Update Form Data
  const handleDataChange = (updates) => {
    setFormData((prev) => {
      const nextData = { ...prev, ...updates };
      // Save draft automatically
      if (typeof window !== "undefined") {
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(nextData));
        } catch (err) {}
      }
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

  // Explicit Save Draft handler
  const handleSaveDraft = () => {
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(formData));
      } catch (err) {
        console.warn("Error saving draft:", err);
      }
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
    if (stepNumber === 7) {
      if (!data.subdomain?.trim()) return false;
      return true;
    }
    return true; // Steps 3, 5, 6 are optional or pre-filled with defaults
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

    // Step 5 is optional as per design

    // Step 6: Template Customization (Pre-filled with defaults)

    // Step 7: Website / Domain
    if (stepNumber === 7) {
      if (!formData.subdomain?.trim()) {
        errs.subdomain = "Please enter a subdomain.";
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
      // Final submission on Step 7 ("Preview Website")
      // Validate all required steps: 1 (Business Info), 2 (Branding), 4 (Products), 7 (Domain)
      const requiredSteps = [1, 2, 4, 7];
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
        const updated = new Set([...prev, 1, 2, 4, 7]);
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
            <span className="text-gray-500">Create Website</span>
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
                  errors={errors}
                />
              )}

              {currentStep === 2 && (
                <Step2BrandingImages
                  formData={formData}
                  onChange={handleDataChange}
                  errors={errors}
                />
              )}

              {currentStep === 3 && (
                <Step3SocialMedia
                  formData={formData}
                  onChange={handleDataChange}
                  errors={errors}
                />
              )}

              {currentStep === 4 && (
                <Step4ProductsServices
                  formData={formData}
                  onChange={handleDataChange}
                  errors={errors}
                />
              )}

              {currentStep === 5 && (
                <Step5OffersDeals
                  formData={formData}
                  onChange={handleDataChange}
                  errors={errors}
                />
              )}

              {currentStep === 6 && (
                <StepTemplateCustomization
                  formData={formData}
                  onChange={handleDataChange}
                  selectedTemplate={selectedTemplate}
                  errors={errors}
                />
              )}

              {currentStep === 7 && (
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
                onSaveDraft={handleSaveDraft}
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

