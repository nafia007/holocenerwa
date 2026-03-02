import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/context/AuthProvider";
import { supabase } from "@/integrations/supabase/client";
import { useNavigate } from "react-router-dom";
import Stepper from "./Stepper";
import ReviewPanel from "./ReviewPanel";
import TokenizationStandardSelect, { tokenizationStandardLabel } from "@/components/tokenize/TokenizationStandardSelect";

const steps = [
  "Contact Information",
  "Asset Information",
  "Tokenization Goals",
  "Review & Submit"
];

const defaultValues = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  company: "",
  assetType: "",
  assetName: "",
  assetLocation: "",
  assetValue: "",
  assetDescription: "",
  ownership: "",
  tokenizationGoals: "",
  timeline: "",
  terms: false,
  tokenizationStandard: ""
};

const required: Record<string, boolean> = {
  firstName: true,
  lastName: true,
  email: true,
  phone: true,
  assetType: true,
  assetName: true,
  assetValue: true,
  assetDescription: true,
  ownership: true,
  tokenizationGoals: true,
  timeline: true,
  terms: true,
  tokenizationStandard: true
};

const assetTypeLabels: Record<string, string> = {
  "real-estate": "Real Estate",
  "art": "Art & Collectibles",
  "intellectual-property": "Intellectual Property",
  "commodities": "Commodities",
  "business": "Business Equity",
  "other": "Other"
};

const ownershipLabels: Record<string, string> = {
  sole: "Sole Owner",
  partnership: "Partnership",
  corporation: "Corporation",
  llc: "LLC",
  trust: "Trust",
  other: "Other"
};

const timelineLabels: Record<string, string> = {
  immediate: "As soon as possible",
  "1-3": "1-3 months",
  "3-6": "3-6 months",
  "6-12": "6-12 months",
  flexible: "Flexible"
};

const SubmitAssetPage = () => {
  const { toast } = useToast();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [values, setValues] = useState<typeof defaultValues>({ ...defaultValues });
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [submitting, setSubmitting] = useState(false);

  // Redirect to auth if not logged in
  React.useEffect(() => {
    if (!user) {
      navigate('/auth');
    }
  }, [user, navigate]);

  // Utility for displaying validation errors
  const getError = (name: string) => {
    if (!required[name]) return "";
    if (!touched[name]) return "";
    if (name === "terms") {
      if (!values.terms) return "You must confirm the accuracy of your information.";
      return "";
    }
    if (!values[name]) return "This field is required.";
    if (name === "email" && !!values.email && !/^[\w\-.]+@[\w\-.]+\.[a-z]{2,}$/i.test(values.email)) {
      return "Please enter a valid email address.";
    }
    if (name === "phone" && !!values.phone && !/^\+?[\d\s-]{7,}$/.test(values.phone)) {
      return "Please enter a valid phone number.";
    }
    return "";
  };

  const setField = (name: string, value: string | number | boolean | File | null) => {
    setValues((v) => ({ ...v, [name]: value }));
    setTouched((t) => ({ ...t, [name]: true }));
  };

  const validateStep = () => {
    switch (step) {
      case 0:
        return ["firstName", "lastName", "email", "phone", "tokenizationStandard"].every((f) => values[f] && !getError(f));
      case 1:
        return ["assetType", "assetName", "assetValue", "assetDescription", "ownership"].every((f) => values[f] && !getError(f));
      case 2:
        return ["tokenizationGoals", "timeline", "terms"].every((f) => values[f] && !getError(f));
      case 3:
        return true;
      default:
        return false;
    }
  };

  const nextStep = () => {
    // Mark all visible fields as touched to show errors
    let update: Record<string, boolean> = {};
    if (step === 0) update = { ...touched, firstName: true, lastName: true, email: true, phone: true, tokenizationStandard: true };
    if (step === 1) update = { ...touched, assetType: true, assetName: true, assetValue: true, assetDescription: true, ownership: true };
    if (step === 2) update = { ...touched, tokenizationGoals: true, timeline: true, terms: true };
    setTouched(update);
    // Check validation
    if (validateStep()) setStep((s) => Math.min(s + 1, steps.length - 1));
  };

  const prevStep = () => setStep((s) => Math.max(s - 1, 0));

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setTouched((prev) => {
      const updated: Record<string, boolean> = { ...prev };
      Object.keys(required).forEach(k => updated[k] = true);
      return updated;
    });
    
    if (!validateStep()) return;
    if (!user) {
      toast({
        title: "Authentication required",
        description: "Please sign in to submit your asset.",
        variant: "destructive",
      });
      return;
    }

    setSubmitting(true);
    
    try {
      console.log('Submitting tokenization request:', values);
      
      const { error } = await supabase
        .from('tokenization_requests')
        .insert({
          user_id: user.id,
          first_name: values.firstName,
          last_name: values.lastName,
          email: values.email,
          phone: values.phone,
          company: values.company,
          tokenization_standard: values.tokenizationStandard,
          asset_type: values.assetType,
          asset_name: values.assetName,
          asset_location: values.assetLocation,
          asset_value: values.assetValue ? parseFloat(values.assetValue.replace(/[^0-9.-]+/g, "")) : null,
          asset_description: values.assetDescription,
          ownership: values.ownership,
          tokenization_goals: values.tokenizationGoals,
          timeline: values.timeline,
        });

      if (error) {
        console.error('Database error:', error);
        toast({
          title: "Submission failed",
          description: "There was an error submitting your request. Please try again.",
          variant: "destructive",
        });
        return;
      }

      setSubmitted(true);
      toast({
        title: "Asset submission received",
        description: "Our team will review your submission and contact you within 2 business days."
      });
    } catch (error) {
      console.error('Submission error:', error);
      toast({
        title: "Submission failed",
        description: "There was an error submitting your request. Please try again.",
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
    }
  };

  // Added: Section panel wrapper for each step and animated errors.
  const stepComponent = () => {
    const Section: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
      <section className="glass-card border border-purple-600/20 bg-gradient-to-br from-white/5 to-purple-900/10 shadow-purple-glow rounded-xl p-6 mb-6 animate-fade-in">
        <h3 className="text-lg font-semibold text-glow mb-5 border-b border-purple-400/20 pb-2 sticky top-0 bg-transparent z-10">{title}</h3>
        {children}
      </section>
    );
    const ErrorMsg = ({ children }: { children: React.ReactNode }) =>
      <div className="text-red-300 text-xs mt-1 animate-fade-in">
        <span className="inline-block bg-red-900/40 px-2 py-1 rounded transition-shadow shadow-red-500/10">{children}</span>
      </div>;

    switch (step) {
      case 0:
        return (
          <Section title="Contact Information">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="firstName" className="text-sm font-medium">First Name *</label>
                <Input
                  id="firstName"
                  className={`bg-gray-700 border-gray-600 focus:ring-2 focus:ring-purple-400 focus:border-purple-400 transition-all ${getError("firstName") ? "border-red-500" : ""}`}
                  value={values.firstName}
                  onChange={(e) => setField("firstName", e.target.value)}
                  onBlur={() => setTouched((t) => ({ ...t, firstName: true }))}
                  required
                />
                {getError("firstName") && <ErrorMsg>{getError("firstName")}</ErrorMsg>}
              </div>
              <div>
                <label htmlFor="lastName" className="text-sm font-medium">Last Name *</label>
                <Input
                  id="lastName"
                  className={`bg-gray-700 border-gray-600 focus:ring-2 focus:ring-purple-400 focus:border-purple-400 transition-all ${getError("lastName") ? "border-red-500" : ""}`}
                  value={values.lastName}
                  onChange={(e) => setField("lastName", e.target.value)}
                  onBlur={() => setTouched((t) => ({ ...t, lastName: true }))}
                  required
                />
                {getError("lastName") && <ErrorMsg>{getError("lastName")}</ErrorMsg>}
              </div>
            </div>
            <div>
              <label htmlFor="email" className="text-sm font-medium">Email Address *</label>
              <Input
                id="email"
                type="email"
                className={`bg-gray-700 border-gray-600 focus:ring-2 focus:ring-purple-400 focus:border-purple-400 transition-all ${getError("email") ? "border-red-500" : ""}`}
                value={values.email}
                onChange={(e) => setField("email", e.target.value)}
                onBlur={() => setTouched((t) => ({ ...t, email: true }))}
                required
              />
              {getError("email") && <ErrorMsg>{getError("email")}</ErrorMsg>}
            </div>
            <div>
              <label htmlFor="phone" className="text-sm font-medium">Phone Number *</label>
              <Input
                id="phone"
                className={`bg-gray-700 border-gray-600 focus:ring-2 focus:ring-purple-400 focus:border-purple-400 transition-all ${getError("phone") ? "border-red-500" : ""}`}
                value={values.phone}
                onChange={(e) => setField("phone", e.target.value)}
                onBlur={() => setTouched((t) => ({ ...t, phone: true }))}
                required
              />
              {getError("phone") && <ErrorMsg>{getError("phone")}</ErrorMsg>}
            </div>
            <div>
              <label htmlFor="company" className="text-sm font-medium">Company/Organization (if applicable)</label>
              <Input
                id="company"
                className="bg-gray-700 border-gray-600 focus:ring-2 focus:ring-purple-400 focus:border-purple-400 transition-all"
                value={values.company}
                onChange={(e) => setField("company", e.target.value)}
              />
            </div>
            <div>
              <TokenizationStandardSelect
                value={values.tokenizationStandard}
                onChange={v => setField("tokenizationStandard", v)}
                error={getError("tokenizationStandard")}
              />
            </div>
          </Section>
        );
      case 1:
        return (
          <Section title="Asset Information">
            <div>
              <label htmlFor="assetType" className="text-sm font-medium">Asset Type *</label>
              <Select
                value={values.assetType}
                onValueChange={(v) => setField("assetType", v)}
              >
                <SelectTrigger className={`bg-gray-700 border-gray-600 focus:ring-2 focus:ring-purple-400 focus:border-purple-400 transition-all ${getError("assetType") ? "border-red-500" : ""}`}>
                  <SelectValue placeholder="Select asset type" />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(assetTypeLabels).map(([val, label]) =>
                    <SelectItem value={val} key={val}>{label}</SelectItem>
                  )}
                </SelectContent>
              </Select>
              {getError("assetType") && <ErrorMsg>{getError("assetType")}</ErrorMsg>}
            </div>
            <div>
              <label htmlFor="assetName" className="text-sm font-medium">Asset Name/Title *</label>
              <Input
                id="assetName"
                className={`bg-gray-700 border-gray-600 focus:ring-2 focus:ring-purple-400 focus:border-purple-400 transition-all ${getError("assetName") ? "border-red-500" : ""}`}
                value={values.assetName}
                onChange={(e) => setField("assetName", e.target.value)}
                onBlur={() => setTouched((t) => ({ ...t, assetName: true }))}
                required
              />
              {getError("assetName") && <ErrorMsg>{getError("assetName")}</ErrorMsg>}
            </div>
            <div>
              <label htmlFor="assetLocation" className="text-sm font-medium">Location (if applicable)</label>
              <Input
                id="assetLocation"
                className="bg-gray-700 border-gray-600 focus:ring-2 focus:ring-purple-400 focus:border-purple-400 transition-all"
                value={values.assetLocation}
                onChange={(e) => setField("assetLocation", e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="assetValue" className="text-sm font-medium">Estimated Value (USD) *</label>
              <Input
                id="assetValue"
                className={`bg-gray-700 border-gray-600 focus:ring-2 focus:ring-purple-400 focus:border-purple-400 transition-all ${getError("assetValue") ? "border-red-500" : ""}`}
                value={values.assetValue}
                onChange={(e) => setField("assetValue", e.target.value)}
                onBlur={() => setTouched((t) => ({ ...t, assetValue: true }))}
                required
              />
              {getError("assetValue") && <ErrorMsg>{getError("assetValue")}</ErrorMsg>}
            </div>
            <div>
              <label htmlFor="assetDescription" className="text-sm font-medium">Asset Description *</label>
              <Textarea
                id="assetDescription"
                className={`bg-gray-700 border-gray-600 focus:ring-2 focus:ring-purple-400 focus:border-purple-400 transition-all min-h-[120px] ${getError("assetDescription") ? "border-red-500" : ""}`}
                placeholder="Please provide details about the asset, its history, condition, and any other relevant information."
                value={values.assetDescription}
                onChange={(e) => setField("assetDescription", e.target.value)}
                onBlur={() => setTouched((t) => ({ ...t, assetDescription: true }))}
                required
              />
              {getError("assetDescription") && <ErrorMsg>{getError("assetDescription")}</ErrorMsg>}
            </div>
            <div>
              <label htmlFor="ownership" className="text-sm font-medium">Current Ownership Structure *</label>
              <Select
                value={values.ownership}
                onValueChange={(v) => setField("ownership", v)}
              >
                <SelectTrigger className={`bg-gray-700 border-gray-600 focus:ring-2 focus:ring-purple-400 focus:border-purple-400 transition-all ${getError("ownership") ? "border-red-500" : ""}`}>
                  <SelectValue placeholder="Select ownership type" />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(ownershipLabels).map(([val, label]) =>
                    <SelectItem value={val} key={val}>{label}</SelectItem>
                  )}
                </SelectContent>
              </Select>
              {getError("ownership") && <ErrorMsg>{getError("ownership")}</ErrorMsg>}
            </div>
          </Section>
        );
      case 2:
        return (
          <Section title="Tokenization Goals">
            <div>
              <label htmlFor="tokenizationGoals" className="text-sm font-medium">
                What are your main objectives for tokenizing this asset? *
              </label>
              <Textarea
                id="tokenizationGoals"
                className={`bg-gray-700 border-gray-600 focus:ring-2 focus:ring-purple-400 focus:border-purple-400 transition-all ${getError("tokenizationGoals") ? "border-red-500" : ""}`}
                placeholder="e.g., Raise capital, increase liquidity, fractional ownership, etc."
                value={values.tokenizationGoals}
                onChange={(e) => setField("tokenizationGoals", e.target.value)}
                onBlur={() => setTouched((t) => ({ ...t, tokenizationGoals: true }))}
                required
              />
              {getError("tokenizationGoals") && <ErrorMsg>{getError("tokenizationGoals")}</ErrorMsg>}
            </div>
            <div>
              <label htmlFor="timeline" className="text-sm font-medium">Desired Timeline *</label>
              <Select
                value={values.timeline}
                onValueChange={(v) => setField("timeline", v)}
              >
                <SelectTrigger className={`bg-gray-700 border-gray-600 focus:ring-2 focus:ring-purple-400 focus:border-purple-400 transition-all ${getError("timeline") ? "border-red-500" : ""}`}>
                  <SelectValue placeholder="Select timeline" />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(timelineLabels).map(([val, label]) =>
                    <SelectItem value={val} key={val}>{label}</SelectItem>
                  )}
                </SelectContent>
              </Select>
              {getError("timeline") && <ErrorMsg>{getError("timeline")}</ErrorMsg>}
            </div>
            <div className="flex items-start space-x-2">
              <Checkbox
                id="termsCheck"
                checked={!!values.terms}
                onCheckedChange={(checked) => setField("terms", checked === true)}
                className="mt-0.5"
              />
              <label
                htmlFor="termsCheck"
                className={`text-sm font-medium leading-none mt-0.5 select-none${getError("terms") ? " text-red-400" : ""}`}
              >
                I understand that this is an initial inquiry and does not constitute a binding agreement. I confirm that the information provided is accurate. *
              </label>
            </div>
            {getError("terms") && <ErrorMsg>{getError("terms")}</ErrorMsg>}
          </Section>
        );
      case 3:
        return (
          <div className="animate-fade-in">
            <ReviewPanel formValues={{
              ...values,
              assetType: assetTypeLabels[values.assetType] || values.assetType,
              ownership: ownershipLabels[values.ownership] || values.ownership,
              timeline: timelineLabels[values.timeline] || values.timeline,
              tokenizationStandard: tokenizationStandardLabel(values.tokenizationStandard)
            }} />
          </div>
        );
      default:
        return null;
    }
  };

  // HUD-STYLE ENHANCEMENTS & GLASS MORPHISM
  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-950 text-white pb-16">
        <div className="bg-gradient-to-r from-purple-900 to-purple-800 py-12 px-4 border-b-4 border-purple-700/80 shadow-purple-glow shadow-lg">
          <div className="container mx-auto">
            <h1 className="text-4xl font-bold mb-2 text-glow">Asset Submitted</h1>
            <p className="text-xl text-purple-100 mb-4">Thank you for submitting your asset!</p>
          </div>
        </div>
        <div className="container mx-auto px-4 py-12 flex items-center justify-center">
          <div className="glass-card p-10 max-w-lg w-full text-center animate-fade-in border-glow">
            <div className="text-4xl mb-3 text-green-400">✓</div>
            <h2 className="text-xl font-bold mb-3 text-glow">Submission Received</h2>
            <div className="text-gray-300 mb-5">Our team will review your submission and contact you within 2 business days.</div>
            <Button className="w-full glass-button text-white" onClick={() => {
              setSubmitted(false); setStep(0); setValues({ ...defaultValues }); setTouched({});
            }}>Submit Another Asset</Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-950 text-white pb-16">
      <div className="bg-gradient-to-r from-purple-900 to-purple-800 py-12 px-4 border-b-[3px] border-purple-700/70 shadow-purple-glow shadow-md">
        <div className="container mx-auto">
          <h1 className="text-4xl font-bold mb-2 text-glow">Submit Your Asset</h1>
          <p className="text-xl text-purple-100 mb-4">Start the process to tokenize your valuable assets</p>
        </div>
      </div>
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Sticky stepper for desktop */}
            <div className="hidden md:block sticky top-4 z-30">
              <Stepper steps={steps} currentStep={step} />
            </div>
            {/* Mobile stepper */}
            <div className="md:hidden mb-4">
              <Stepper steps={steps} currentStep={step} />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-1">
              <div className="glass-card p-6 rounded-lg mb-6 border-glow shadow-purple-glow">
                <h2 className="text-xl font-bold mb-4 text-glow">Submit an Asset</h2>
                <p className="text-gray-300 mb-4">
                  Tell us about your asset to start the tokenization process. Our team will review your submission and contact you to discuss next steps.
                </p>
                <ul className="list-disc list-inside text-gray-300 space-y-2">
                  <li>Complete asset information</li>
                  <li>Choose a tokenization standard</li>
                  <li>Share ownership documentation</li>
                  <li>Describe revenue potential</li>
                  <li>Explain tokenization goals</li>
                </ul>
              </div>
              <div className="glass-card p-6 rounded-lg border-glow">
                <h3 className="text-lg font-bold mb-4 text-glow">What to Expect</h3>
                <ol className="list-decimal list-inside text-gray-300 space-y-3">
                  <li className="pb-3 border-b border-gray-700">
                    <span className="font-medium">Initial Review</span>
                    <p className="text-sm text-gray-400 mt-1 ml-5">Our team will review your submission within 2 business days</p>
                  </li>
                  <li className="pb-3 border-b border-gray-700">
                    <span className="font-medium">Consultation Call</span>
                    <p className="text-sm text-gray-400 mt-1 ml-5">Schedule a detailed discussion about your asset and goals</p>
                  </li>
                  <li className="pb-3 border-b border-gray-700">
                    <span className="font-medium">Valuation & Assessment</span>
                    <p className="text-sm text-gray-400 mt-1 ml-5">Professional evaluation of your asset's tokenization potential</p>
                  </li>
                  <li>
                    <span className="font-medium">Proposal & Roadmap</span>
                    <p className="text-sm text-gray-400 mt-1 ml-5">Receive a customized tokenization plan and timeline</p>
                  </li>
                </ol>
              </div>
            </div>
            <div className="md:col-span-2">
              <div className="rounded-xl border border-purple-500/30 bg-gradient-to-br from-purple-900/10 to-slate-900/30 shadow-purple-glow glass-card">
                <form onSubmit={handleSubmit} className="space-y-8">
                  {stepComponent()}
                  <div className="flex justify-between mt-6 gap-2">
                    {step > 0 &&
                      <Button type="button" variant="secondary" className="w-28 glass-button text-white" onClick={prevStep}>
                        Back
                      </Button>
                    }
                    {step < steps.length - 1 &&
                      <Button type="button" className="ml-auto w-32 glass-button bg-purple-600 text-white hover:bg-purple-700 border-purple-500" onClick={nextStep}>
                        Next
                      </Button>
                    }
                    {step === steps.length - 1 &&
                      <Button
                        type="submit"
                        className="ml-auto w-40 glass-button bg-purple-600 text-white hover:bg-purple-700 border-purple-500"
                        disabled={submitting}
                      >
                        {submitting ? "Submitting..." : "Submit Asset for Review"}
                      </Button>
                    }
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubmitAssetPage;
