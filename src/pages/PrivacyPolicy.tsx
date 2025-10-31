import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <section className="bg-gradient-to-b from-primary/5 to-background py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">Privacy Policy</h1>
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
                    <CardTitle className="text-2xl mb-4">Introduction</CardTitle>
                    <p className="text-muted-foreground leading-relaxed">
                      At Vedessa, we are committed to protecting your privacy and ensuring the security of your personal information. 
                      This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our 
                      website and use our services.
                    </p>
                  </div>

                  <div>
                    <CardTitle className="text-2xl mb-4">Information We Collect</CardTitle>
                    <div className="space-y-4 text-muted-foreground">
                      <div>
                        <h3 className="font-semibold text-foreground mb-2">Personal Information</h3>
                        <p className="leading-relaxed">
                          We collect information that you provide directly to us, including:
                        </p>
                        <ul className="list-disc list-inside mt-2 space-y-1 ml-4">
                          <li>Name and contact information (email, phone number, address)</li>
                          <li>Account credentials</li>
                          <li>Payment information</li>
                          <li>Order history and preferences</li>
                          <li>Communication preferences</li>
                        </ul>
                      </div>

                      <div>
                        <h3 className="font-semibold text-foreground mb-2">Automatically Collected Information</h3>
                        <p className="leading-relaxed">
                          When you visit our website, we automatically collect certain information about your device and 
                          browsing actions, including:
                        </p>
                        <ul className="list-disc list-inside mt-2 space-y-1 ml-4">
                          <li>IP address and browser type</li>
                          <li>Device information</li>
                          <li>Pages visited and time spent</li>
                          <li>Referring URLs</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div>
                    <CardTitle className="text-2xl mb-4">How We Use Your Information</CardTitle>
                    <p className="text-muted-foreground leading-relaxed mb-2">
                      We use the information we collect to:
                    </p>
                    <ul className="list-disc list-inside space-y-1 text-muted-foreground ml-4">
                      <li>Process and fulfill your orders</li>
                      <li>Communicate with you about your orders and account</li>
                      <li>Provide customer support</li>
                      <li>Send you marketing communications (with your consent)</li>
                      <li>Improve our website and services</li>
                      <li>Prevent fraud and enhance security</li>
                      <li>Comply with legal obligations</li>
                    </ul>
                  </div>

                  <div>
                    <CardTitle className="text-2xl mb-4">Information Sharing</CardTitle>
                    <p className="text-muted-foreground leading-relaxed">
                      We do not sell your personal information. We may share your information with:
                    </p>
                    <ul className="list-disc list-inside space-y-1 text-muted-foreground ml-4 mt-2">
                      <li>Service providers who assist in our operations (payment processors, shipping companies)</li>
                      <li>Legal authorities when required by law</li>
                      <li>Business partners with your consent</li>
                    </ul>
                  </div>

                  <div>
                    <CardTitle className="text-2xl mb-4">Data Security</CardTitle>
                    <p className="text-muted-foreground leading-relaxed">
                      We implement appropriate technical and organizational measures to protect your personal information 
                      against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission 
                      over the internet is 100% secure.
                    </p>
                  </div>

                  <div>
                    <CardTitle className="text-2xl mb-4">Your Rights</CardTitle>
                    <p className="text-muted-foreground leading-relaxed mb-2">
                      You have the right to:
                    </p>
                    <ul className="list-disc list-inside space-y-1 text-muted-foreground ml-4">
                      <li>Access and update your personal information</li>
                      <li>Request deletion of your data</li>
                      <li>Opt-out of marketing communications</li>
                      <li>Object to processing of your data</li>
                      <li>Request data portability</li>
                    </ul>
                  </div>

                  <div>
                    <CardTitle className="text-2xl mb-4">Cookies</CardTitle>
                    <p className="text-muted-foreground leading-relaxed">
                      We use cookies and similar tracking technologies to enhance your browsing experience, analyze site 
                      traffic, and personalize content. You can control cookies through your browser settings.
                    </p>
                  </div>

                  <div>
                    <CardTitle className="text-2xl mb-4">Contact Us</CardTitle>
                    <p className="text-muted-foreground leading-relaxed">
                      If you have questions about this Privacy Policy or our data practices, please contact us at:
                    </p>
                    <p className="mt-2 text-foreground">
                      Email: privacy@vedessa.com<br />
                      Phone: +91 (22) 1234-5678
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
