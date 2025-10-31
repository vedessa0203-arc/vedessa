import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function Terms() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <section className="bg-gradient-to-b from-primary/5 to-background py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">Terms & Conditions</h1>
              <p className="text-muted-foreground">Last updated: {new Date().toLocaleDateString()}</p>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <Card>
                <CardContent className="p-8 space-y-8">
                  <div>
                    <CardTitle className="text-2xl mb-4">Agreement to Terms</CardTitle>
                    <p className="text-muted-foreground leading-relaxed">
                      By accessing and using Vedessa's website and services, you agree to be bound by these Terms and 
                      Conditions. If you disagree with any part of these terms, you may not access our services.
                    </p>
                  </div>

                  <div>
                    <CardTitle className="text-2xl mb-4">Use of Services</CardTitle>
                    <div className="space-y-4 text-muted-foreground">
                      <p className="leading-relaxed">
                        You agree to use our services only for lawful purposes and in accordance with these Terms. You agree not to:
                      </p>
                      <ul className="list-disc list-inside space-y-1 ml-4">
                        <li>Violate any applicable laws or regulations</li>
                        <li>Infringe upon intellectual property rights</li>
                        <li>Transmit harmful or malicious code</li>
                        <li>Attempt to gain unauthorized access to our systems</li>
                        <li>Interfere with other users' access to the service</li>
                      </ul>
                    </div>
                  </div>

                  <div>
                    <CardTitle className="text-2xl mb-4">Account Registration</CardTitle>
                    <p className="text-muted-foreground leading-relaxed">
                      To make purchases, you must create an account and provide accurate, complete information. You are 
                      responsible for maintaining the confidentiality of your account credentials and for all activities 
                      that occur under your account.
                    </p>
                  </div>

                  <div>
                    <CardTitle className="text-2xl mb-4">Products and Orders</CardTitle>
                    <div className="space-y-4 text-muted-foreground">
                      <div>
                        <h3 className="font-semibold text-foreground mb-2">Product Information</h3>
                        <p className="leading-relaxed">
                          We strive to provide accurate product descriptions and pricing. However, we do not warrant that 
                          product descriptions, colors, or other content is accurate, complete, reliable, or error-free.
                        </p>
                      </div>

                      <div>
                        <h3 className="font-semibold text-foreground mb-2">Pricing</h3>
                        <p className="leading-relaxed">
                          All prices are in Indian Rupees (INR) and are subject to change without notice. We reserve the 
                          right to modify prices at any time.
                        </p>
                      </div>

                      <div>
                        <h3 className="font-semibold text-foreground mb-2">Order Acceptance</h3>
                        <p className="leading-relaxed">
                          We reserve the right to refuse or cancel any order for any reason, including product availability, 
                          errors in pricing or product information, or suspected fraud.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <CardTitle className="text-2xl mb-4">Payment Terms</CardTitle>
                    <p className="text-muted-foreground leading-relaxed">
                      Payment must be made in full at the time of purchase using accepted payment methods. We use secure 
                      payment processing services to protect your financial information.
                    </p>
                  </div>

                  <div>
                    <CardTitle className="text-2xl mb-4">Shipping and Delivery</CardTitle>
                    <p className="text-muted-foreground leading-relaxed mb-2">
                      We ship to addresses within India. Delivery times are estimates and not guaranteed. Risk of loss 
                      passes to you upon delivery.
                    </p>
                    <ul className="list-disc list-inside space-y-1 text-muted-foreground ml-4">
                      <li>Standard delivery: 5-7 business days</li>
                      <li>Express delivery: 2-3 business days</li>
                      <li>Free shipping on orders over ₹1000</li>
                    </ul>
                  </div>

                  <div>
                    <CardTitle className="text-2xl mb-4">Returns and Refunds</CardTitle>
                    <p className="text-muted-foreground leading-relaxed">
                      We accept returns within 30 days of delivery for unopened products in original packaging. Refunds 
                      will be processed within 7-10 business days of receiving the returned item. Shipping costs are 
                      non-refundable unless the return is due to our error.
                    </p>
                  </div>

                  <div>
                    <CardTitle className="text-2xl mb-4">Intellectual Property</CardTitle>
                    <p className="text-muted-foreground leading-relaxed">
                      All content on this website, including text, graphics, logos, images, and software, is the property 
                      of Vedessa and protected by copyright and trademark laws. You may not reproduce, distribute, or 
                      create derivative works without our express written permission.
                    </p>
                  </div>

                  <div>
                    <CardTitle className="text-2xl mb-4">Disclaimer of Warranties</CardTitle>
                    <p className="text-muted-foreground leading-relaxed">
                      Our products and services are provided "as is" without warranties of any kind, either express or 
                      implied. We do not warrant that our website will be uninterrupted, error-free, or secure.
                    </p>
                  </div>

                  <div>
                    <CardTitle className="text-2xl mb-4">Limitation of Liability</CardTitle>
                    <p className="text-muted-foreground leading-relaxed">
                      To the maximum extent permitted by law, Vedessa shall not be liable for any indirect, incidental, 
                      special, or consequential damages arising from your use of our services.
                    </p>
                  </div>

                  <div>
                    <CardTitle className="text-2xl mb-4">Medical Disclaimer</CardTitle>
                    <p className="text-muted-foreground leading-relaxed">
                      Our products are not intended to diagnose, treat, cure, or prevent any disease. Consult with a 
                      healthcare professional before using any supplements, especially if you are pregnant, nursing, or 
                      have a medical condition.
                    </p>
                  </div>

                  <div>
                    <CardTitle className="text-2xl mb-4">Changes to Terms</CardTitle>
                    <p className="text-muted-foreground leading-relaxed">
                      We reserve the right to modify these Terms at any time. Changes will be effective immediately upon 
                      posting. Your continued use of our services after changes constitutes acceptance of the modified Terms.
                    </p>
                  </div>

                  <div>
                    <CardTitle className="text-2xl mb-4">Contact Information</CardTitle>
                    <p className="text-muted-foreground leading-relaxed">
                      For questions about these Terms, please contact us at:
                    </p>
                    <p className="mt-2 text-foreground">
                      Email: legal@vedessa.com<br />
                      Phone: +91 (22) 1234-5678<br />
                      Address: 123 Wellness Street, Ayurveda Plaza, Mumbai, India 400001
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
