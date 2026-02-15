import { useState } from "react";
import { motion } from "framer-motion";
import { useSEO } from "@/lib/seo";
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2 } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.4, 0.25, 1] } },
};
const fadeLeft = {
  hidden: { opacity: 0, x: -50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: [0.25, 0.4, 0.25, 1] } },
};
const fadeRight = {
  hidden: { opacity: 0, x: 50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: [0.25, 0.4, 0.25, 1] } },
};
const scaleUp = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: [0.25, 0.4, 0.25, 1] } },
};
const stagger = { visible: { transition: { staggerChildren: 0.12 } } };

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  email: z.string().email("Please enter a valid email").optional().or(z.literal("")),
  interest: z.enum(["VPP", "EKNAAM", "Both"], { required_error: "Please select an option" }),
  message: z.string().optional().or(z.literal("")),
});

type ContactForm = z.infer<typeof contactSchema>;

const faqs = [
  { q: "VPP programs किती कालावधीचे आहेत?", a: "VPP programs monthly sessions पासून ते intensive workshops पर्यंत विविध formats मध्ये उपलब्ध आहेत. तुमच्या गरजेनुसार योग्य program निवडता येतो." },
  { q: "EKNAAM program कोणत्या वयोगटासाठी आहे?", a: "EKNAAM programs 8-16 वयोगटातील मुलांसाठी designed आहेत. Age-appropriate modules through interactive activities." },
  { q: "Fees structure काय आहे?", a: "Programs ची fees program type आणि duration वर अवलंबून असते. कृपया WhatsApp वर संपर्क करा तपशीलांसाठी." },
  { q: "Online sessions available आहेत का?", a: "हो, काही VPP programs online format मध्ये उपलब्ध आहेत. EKNAAM programs सध्या in-person आहेत." },
  { q: "Trial session available आहे का?", a: "हो, आम्ही introductory sessions offer करतो जेणेकरून तुम्ही program experience करू शकता." },
];

export default function Contact() {
  useSEO({
    title: "Contact Us | VPP Group",
    description: "Get in touch with VPP Group. Contact us via WhatsApp, phone, or email to learn about our financial education programs for adults and children.",
  });

  const { toast } = useToast();
  const [submitted, setSubmitted] = useState(false);

  const form = useForm<ContactForm>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      interest: "VPP",
      message: "",
    },
  });

  const mutation = useMutation({
    mutationFn: async (data: ContactForm) => {
      await apiRequest("POST", "/api/contact", data);
    },
    onSuccess: () => {
      setSubmitted(true);
      form.reset();
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Something went wrong. Please try again or contact us directly.",
        variant: "destructive",
      });
    },
  });

  return (
    <div>
      <section className="relative min-h-[40vh] flex items-center" style={{ backgroundColor: "#4A5F7F" }} data-testid="section-contact-hero">
        <div className="max-w-[1200px] mx-auto px-5 py-28">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.span variants={fadeUp} className="inline-block text-xs uppercase tracking-[0.2em] font-semibold mb-3 text-white/60">
              Contact Us
            </motion.span>
            <motion.h1 variants={fadeUp} className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
              आमच्याशी संपर्क साधा
            </motion.h1>
            <motion.p variants={fadeUp} className="text-white/70 max-w-xl text-lg">
              Your financial transformation is just one conversation away.
            </motion.p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 md:py-24" style={{ backgroundColor: "#FAF8F5" }} data-testid="section-contact-form">
        <div className="max-w-[1200px] mx-auto px-5">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeLeft}
            >
              {submitted ? (
                <motion.div variants={fadeUp}>
                  <Card className="border-0" style={{ backgroundColor: "#E8EDE6" }}>
                    <CardContent className="p-10 text-center">
                      <CheckCircle2 className="w-16 h-16 mx-auto mb-4" style={{ color: "#8B9D83" }} />
                      <h3 className="text-xl font-bold mb-2" style={{ color: "#4A5F7F" }}>Thank You!</h3>
                      <p className="text-muted-foreground text-sm mb-4">
                        Your message has been received. Our team will contact you within 24 hours.
                      </p>
                      <Button onClick={() => setSubmitted(false)} variant="outline" data-testid="button-send-another">
                        Send Another Message
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              ) : (
                <motion.div variants={fadeUp}>
                  <Card>
                    <CardContent className="p-6 md:p-8">
                      <h2 className="text-xl font-bold mb-6" style={{ color: "#4A5F7F" }}>Send us a Message</h2>
                      <form
                        onSubmit={form.handleSubmit((data) => mutation.mutate(data))}
                        className="space-y-5"
                        data-testid="form-contact"
                      >
                        <div>
                          <Label htmlFor="name" className="text-sm font-medium mb-1.5 block">Name *</Label>
                          <Input
                            id="name"
                            data-testid="input-name"
                            placeholder="तुमचे नाव"
                            {...form.register("name")}
                          />
                          {form.formState.errors.name && (
                            <p className="text-xs mt-1" style={{ color: "#D4896B" }}>{form.formState.errors.name.message}</p>
                          )}
                        </div>

                        <div>
                          <Label htmlFor="phone" className="text-sm font-medium mb-1.5 block">Phone *</Label>
                          <Input
                            id="phone"
                            data-testid="input-phone"
                            placeholder="+91 99999 99999"
                            {...form.register("phone")}
                          />
                          {form.formState.errors.phone && (
                            <p className="text-xs mt-1" style={{ color: "#D4896B" }}>{form.formState.errors.phone.message}</p>
                          )}
                        </div>

                        <div>
                          <Label htmlFor="email" className="text-sm font-medium mb-1.5 block">Email</Label>
                          <Input
                            id="email"
                            data-testid="input-email"
                            type="email"
                            placeholder="your@email.com"
                            {...form.register("email")}
                          />
                          {form.formState.errors.email && (
                            <p className="text-xs mt-1" style={{ color: "#D4896B" }}>{form.formState.errors.email.message}</p>
                          )}
                        </div>

                        <div>
                          <Label className="text-sm font-medium mb-2.5 block">Interested In *</Label>
                          <RadioGroup
                            value={form.watch("interest")}
                            onValueChange={(val) => form.setValue("interest", val as "VPP" | "EKNAAM" | "Both")}
                            className="flex flex-wrap gap-4"
                          >
                            {[
                              { value: "VPP", label: "VPP (Adults)" },
                              { value: "EKNAAM", label: "EKNAAM (Children)" },
                              { value: "Both", label: "Both Programs" },
                            ].map((opt) => (
                              <div key={opt.value} className="flex items-center gap-2">
                                <RadioGroupItem value={opt.value} id={opt.value} data-testid={`radio-${opt.value.toLowerCase()}`} />
                                <Label htmlFor={opt.value} className="text-sm cursor-pointer">{opt.label}</Label>
                              </div>
                            ))}
                          </RadioGroup>
                          {form.formState.errors.interest && (
                            <p className="text-xs mt-1" style={{ color: "#D4896B" }}>{form.formState.errors.interest.message}</p>
                          )}
                        </div>

                        <div>
                          <Label htmlFor="message" className="text-sm font-medium mb-1.5 block">Message</Label>
                          <Textarea
                            id="message"
                            data-testid="input-message"
                            placeholder="तुमचा संदेश..."
                            className="resize-none"
                            rows={4}
                            {...form.register("message")}
                          />
                        </div>

                        <Button
                          type="submit"
                          data-testid="button-submit-contact"
                          disabled={mutation.isPending}
                          className="w-full gap-2"
                        >
                          {mutation.isPending ? "Sending..." : (
                            <>
                              <Send className="w-4 h-4" />
                              Submit
                            </>
                          )}
                        </Button>
                        <p className="text-xs text-muted-foreground text-center">
                          We respect your privacy. Your information is safe with us.
                        </p>
                      </form>
                    </CardContent>
                  </Card>
                </motion.div>
              )}
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeRight}
              className="space-y-6"
            >
              <motion.div variants={fadeUp}>
                <h2 className="text-xl font-bold mb-6" style={{ color: "#4A5F7F" }}>Get in Touch</h2>
              </motion.div>

              {[
                { icon: Phone, label: "Phone", value: "+91 99999 99999", href: "tel:+919999999999" },
                { icon: SiWhatsapp, label: "WhatsApp", value: "+91 99999 99999", href: "https://wa.me/919999999999" },
                { icon: Mail, label: "Email", value: "info@vppgroup.in", href: "mailto:info@vppgroup.in" },
                { icon: MapPin, label: "Address", value: "Pune, Maharashtra, India", href: "#" },
                { icon: Clock, label: "Office Hours", value: "Mon-Sat: 10:00 AM - 7:00 PM", href: "#" },
              ].map((item) => (
                <motion.div key={item.label} variants={fadeUp}>
                  <a href={item.href} target={item.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="block">
                    <Card className="hover-elevate">
                      <CardContent className="p-4 flex items-center gap-4">
                        <div className="w-10 h-10 rounded-md flex items-center justify-center shrink-0" style={{ backgroundColor: "#E8EDE6" }}>
                          <item.icon className="w-5 h-5" style={{ color: "#8B9D83" }} />
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">{item.label}</p>
                          <p className="text-sm font-medium" data-testid={`text-contact-${item.label.toLowerCase()}`}>{item.value}</p>
                        </div>
                      </CardContent>
                    </Card>
                  </a>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24" data-testid="section-faq">
        <div className="max-w-[800px] mx-auto px-5">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={stagger}
          >
            <motion.h2 variants={fadeUp} className="text-2xl sm:text-3xl font-bold mb-8 text-center" style={{ color: "#4A5F7F" }}>
              Frequently Asked Questions
            </motion.h2>
            <motion.div variants={scaleUp}>
              <Accordion type="single" collapsible className="space-y-2">
                {faqs.map((faq, i) => (
                  <AccordionItem key={i} value={`faq-${i}`} className="border rounded-md px-4" data-testid={`faq-item-${i}`}>
                    <AccordionTrigger className="text-sm font-medium hover:no-underline" style={{ color: "#4A5F7F" }}>
                      {faq.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-sm text-muted-foreground">
                      {faq.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
