
import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/hooks/use-toast";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Calendar } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/context/AuthProvider";

interface KYCFormState {
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  country: string;
  address: string;
  city: string;
  state: string;
  postalCode: string;
  idNumber: string;
  idType: string;
  comments: string;
}

const initialForm: KYCFormState = {
  firstName: "",
  lastName: "",
  dateOfBirth: "",
  country: "",
  address: "",
  city: "",
  state: "",
  postalCode: "",
  idNumber: "",
  idType: "",
  comments: "",
};

const idTypes = [
  "Passport",
  "Driver's License",
  "National ID",
  "Other"
];

const KYCForm: React.FC = () => {
  const { user } = useAuth();
  const [form, setForm] = useState<KYCFormState>(initialForm);
  const [loading, setLoading] = useState(false);
  const [touched, setTouched] = useState<{[K in keyof KYCFormState]?: boolean}>({});

  const validate = (): { [key: string]: string } => {
    const errors: { [key: string]: string } = {};
    if (!form.firstName.trim()) errors.firstName = "First name is required";
    if (!form.lastName.trim()) errors.lastName = "Last name is required";
    if (!form.dateOfBirth) errors.dateOfBirth = "Date of birth is required";
    if (!form.country.trim()) errors.country = "Country is required";
    if (!form.address.trim()) errors.address = "Address is required";
    if (!form.city.trim()) errors.city = "City is required";
    if (!form.state.trim()) errors.state = "State/Province is required";
    if (!form.postalCode.trim()) errors.postalCode = "Postal code is required";
    if (!form.idNumber.trim()) errors.idNumber = "ID number is required";
    if (!form.idType.trim()) errors.idType = "ID type is required";
    return errors;
  };

  const errors = validate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setTouched({ ...touched, [e.target.name]: true });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched(
      Object.keys(initialForm).reduce((acc, cur) => ({ ...acc, [cur]: true }), {})
    );
    if (Object.keys(validate()).length > 0) {
      toast({
        title: "Please correct errors before submitting.",
        variant: "destructive",
      });
      return;
    }
    
    if (!user) {
      toast({
        title: "Authentication required",
        description: "Please sign in to submit KYC application.",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    
    try {
      const { error } = await supabase
        .from('kyc_submissions')
        .insert({
          user_id: user.id,
          first_name: form.firstName,
          last_name: form.lastName,
          date_of_birth: form.dateOfBirth,
          country: form.country,
          address: form.address,
          city: form.city,
          state: form.state,
          postal_code: form.postalCode,
          id_number: form.idNumber,
          id_type: form.idType,
          comments: form.comments,
        });

      if (error) {
        console.error('KYC submission error:', error);
        toast({
          title: "Submission failed",
          description: "There was an error submitting your KYC application. Please try again.",
          variant: "destructive",
        });
        return;
      }

      toast({
        title: "KYC Submitted Successfully",
        description: "We have received your KYC application. It will be reviewed soon.",
      });
      setForm(initialForm);
      setTouched({});
    } catch (error) {
      console.error('KYC submission error:', error);
      toast({
        title: "Submission failed",
        description: "There was an unexpected error. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="mx-auto max-w-lg bg-gray-900 text-white border border-gray-800">
      <form onSubmit={handleSubmit}>
        <CardHeader>
          <CardTitle>KYC Verification</CardTitle>
          <div className="text-gray-400 mt-1 text-sm">
            Please fill in the required fields accurately for identity verification.
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="firstName" className="text-sm font-medium">First Name *</label>
              <Input
                id="firstName"
                name="firstName"
                value={form.firstName}
                onChange={handleChange}
                onBlur={handleBlur}
                className="bg-gray-800 border-gray-700"
                required
              />
              {touched.firstName && errors.firstName && (
                <span className="text-xs text-red-500">{errors.firstName}</span>
              )}
            </div>
            <div>
              <label htmlFor="lastName" className="text-sm font-medium">Last Name *</label>
              <Input
                id="lastName"
                name="lastName"
                value={form.lastName}
                onChange={handleChange}
                onBlur={handleBlur}
                className="bg-gray-800 border-gray-700"
                required
              />
              {touched.lastName && errors.lastName && (
                <span className="text-xs text-red-500">{errors.lastName}</span>
              )}
            </div>
            <div className="md:col-span-2">
              <label htmlFor="dateOfBirth" className="text-sm font-medium flex items-center gap-1">
                Date of Birth * <Calendar className="w-4 h-4 text-gray-400" />
              </label>
              <Input
                id="dateOfBirth"
                name="dateOfBirth"
                type="date"
                value={form.dateOfBirth}
                onChange={handleChange}
                onBlur={handleBlur}
                className="bg-gray-800 border-gray-700"
                required
              />
              {touched.dateOfBirth && errors.dateOfBirth && (
                <span className="text-xs text-red-500">{errors.dateOfBirth}</span>
              )}
            </div>
            <div>
              <label htmlFor="country" className="text-sm font-medium">Country *</label>
              <Input
                id="country"
                name="country"
                value={form.country}
                onChange={handleChange}
                onBlur={handleBlur}
                className="bg-gray-800 border-gray-700"
                required
              />
              {touched.country && errors.country && (
                <span className="text-xs text-red-500">{errors.country}</span>
              )}
            </div>
            <div>
              <label htmlFor="state" className="text-sm font-medium">State/Province *</label>
              <Input
                id="state"
                name="state"
                value={form.state}
                onChange={handleChange}
                onBlur={handleBlur}
                className="bg-gray-800 border-gray-700"
                required
              />
              {touched.state && errors.state && (
                <span className="text-xs text-red-500">{errors.state}</span>
              )}
            </div>
            <div>
              <label htmlFor="city" className="text-sm font-medium">City *</label>
              <Input
                id="city"
                name="city"
                value={form.city}
                onChange={handleChange}
                onBlur={handleBlur}
                className="bg-gray-800 border-gray-700"
                required
              />
              {touched.city && errors.city && (
                <span className="text-xs text-red-500">{errors.city}</span>
              )}
            </div>
            <div>
              <label htmlFor="postalCode" className="text-sm font-medium">Postal Code *</label>
              <Input
                id="postalCode"
                name="postalCode"
                value={form.postalCode}
                onChange={handleChange}
                onBlur={handleBlur}
                className="bg-gray-800 border-gray-700"
                required
              />
              {touched.postalCode && errors.postalCode && (
                <span className="text-xs text-red-500">{errors.postalCode}</span>
              )}
            </div>
            <div className="md:col-span-2">
              <label htmlFor="address" className="text-sm font-medium">Address *</label>
              <Input
                id="address"
                name="address"
                value={form.address}
                onChange={handleChange}
                onBlur={handleBlur}
                className="bg-gray-800 border-gray-700"
                required
              />
              {touched.address && errors.address && (
                <span className="text-xs text-red-500">{errors.address}</span>
              )}
            </div>
            <div>
              <label htmlFor="idType" className="text-sm font-medium">ID Type *</label>
              <select
                id="idType"
                name="idType"
                value={form.idType}
                onChange={handleChange}
                onBlur={handleBlur}
                className="bg-gray-800 border-gray-700 rounded-md w-full px-3 py-2 text-base"
                required
              >
                <option value="">Select...</option>
                {idTypes.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
              {touched.idType && errors.idType && (
                <span className="text-xs text-red-500">{errors.idType}</span>
              )}
            </div>
            <div>
              <label htmlFor="idNumber" className="text-sm font-medium">ID Number *</label>
              <Input
                id="idNumber"
                name="idNumber"
                value={form.idNumber}
                onChange={handleChange}
                onBlur={handleBlur}
                className="bg-gray-800 border-gray-700"
                required
              />
              {touched.idNumber && errors.idNumber && (
                <span className="text-xs text-red-500">{errors.idNumber}</span>
              )}
            </div>
            <div className="md:col-span-2">
              <label htmlFor="comments" className="text-sm font-medium">Additional Information</label>
              <Textarea
                id="comments"
                name="comments"
                value={form.comments}
                onChange={handleChange}
                className="bg-gray-800 border-gray-700 min-h-[80px]"
                placeholder="Share any extra details useful for KYC review (optional)."
              />
            </div>
          </div>
        </CardContent>
        <CardFooter>
          <Button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700"
            disabled={loading}
          >
            {loading ? "Submitting..." : "Submit KYC"}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
};

export default KYCForm;
