import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CheckCircle, Send } from "lucide-react";

const enquirySchema = z.object({
  parentName: z.string().min(2, "Please enter your name"),
  childName: z.string().min(2, "Please enter your child's name"),
  childAge: z.string().min(1, "Please enter your child's age"),
  classApplying: z.string().min(1, "Please select a class"),
  mobile: z.string().min(10, "Please enter a valid mobile number").max(15),
  message: z.string().optional(),
});

type EnquiryForm = z.infer<typeof enquirySchema>;

export default function EnquiryForm() {
  const [submitted, setSubmitted] = useState(false);

  const form = useForm<EnquiryForm>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      parentName: "",
      childName: "",
      childAge: "",
      classApplying: "",
      mobile: "",
      message: "",
    },
  });

  function onSubmit(_data: EnquiryForm) {
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center py-10 text-center">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
          <CheckCircle className="w-10 h-10 text-green-500" />
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">Thank You!</h3>
        <p className="text-gray-600 max-w-sm">
          Our team will call you within 24 hours. For immediate assistance, call us at{" "}
          <a href="tel:+919441868384" className="text-amber-600 font-bold">+91 94418 68384</a>.
        </p>
      </div>
    );
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="parentName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Parent's Name *</FormLabel>
                <FormControl>
                  <Input placeholder="Your full name" {...field} data-testid="input-parent-name" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="childName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Child's Name *</FormLabel>
                <FormControl>
                  <Input placeholder="Child's full name" {...field} data-testid="input-child-name" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="childAge"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Child's Age *</FormLabel>
                <FormControl>
                  <Input placeholder="e.g., 4 years" {...field} data-testid="input-child-age" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="classApplying"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Class Applying For *</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger data-testid="select-class">
                      <SelectValue placeholder="Select class" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="pre-nursery">Pre-Nursery</SelectItem>
                    <SelectItem value="nursery">Nursery / LKG</SelectItem>
                    <SelectItem value="ukg">UKG</SelectItem>
                    <SelectItem value="class-1">Class 1</SelectItem>
                    <SelectItem value="class-2">Class 2</SelectItem>
                    <SelectItem value="class-3">Class 3</SelectItem>
                    <SelectItem value="class-4">Class 4</SelectItem>
                    <SelectItem value="class-5">Class 5</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="mobile"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Mobile Number *</FormLabel>
              <FormControl>
                <Input placeholder="+91 XXXXX XXXXX" type="tel" {...field} data-testid="input-mobile" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Message / Questions (optional)</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Any questions or special requirements..."
                  className="resize-none"
                  rows={3}
                  {...field}
                  data-testid="textarea-message"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <button
          type="submit"
          className="w-full flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-600 text-white font-bold py-3 px-6 rounded-lg transition-colors text-base"
          data-testid="button-submit-enquiry"
        >
          <Send className="w-4 h-4" />
          Send Enquiry
        </button>

        <p className="text-center text-sm text-gray-500">
          OR call us directly:{" "}
          <a href="tel:+919441868384" className="text-amber-600 font-bold hover:underline">
            +91 94418 68384
          </a>{" "}
          |{" "}
          <a
            href="https://wa.me/919441868384"
            target="_blank"
            rel="noopener noreferrer"
            className="text-green-600 font-semibold hover:underline"
          >
            WhatsApp Us
          </a>
        </p>
      </form>
    </Form>
  );
}
