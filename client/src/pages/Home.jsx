import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Scale, MessageSquare, Shield, Book, Zap, Users, ChevronRight } from "lucide-react";
import heroImage from "@assets/generated_images/Supreme_Court_legal_hero_15809051.png";

export default function HomePage() {
  const [, setLocation] = useLocation();
  const features = [
    {
      icon: MessageSquare,
      title: "AI-Powered Chat",
      description: "Get instant answers to your legal questions through our intelligent AI assistant powered by advanced language models."
    },
    {
      icon: Book,
      title: "Constitutional Knowledge",
      description: "Access comprehensive information about the Indian Constitution, fundamental rights, and constitutional bodies."
    },
    {
      icon: Shield,
      title: "Secure & Private",
      description: "Your queries and data are protected with enterprise-grade security and encryption protocols."
    },
    {
      icon: Zap,
      title: "Fast Responses",
      description: "Receive accurate legal guidance in seconds, saving you time and providing clarity on legal matters."
    },
    {
      icon: Users,
      title: "User-Friendly",
      description: "Designed for everyone - no legal expertise required to understand and navigate the system."
    },
    {
      icon: Scale,
      title: "Reliable Information",
      description: "Backed by verified legal sources and continuously updated to reflect current laws and regulations."
    }
  ];

  const howItWorks = [
    {
      step: "1",
      title: "Create Account",
      description: "Sign up with your email and create a secure account in minutes."
    },
    {
      step: "2",
      title: "Ask Questions",
      description: "Type your legal query in natural language - no legal jargon needed."
    },
    {
      step: "3",
      title: "Get Answers",
      description: "Receive detailed, accurate responses powered by AI and verified legal knowledge."
    }
  ];

  const faqs = [
    {
      question: "What is AI Legal Advisor?",
      answer: "AI Legal Advisor is an intelligent system that provides legal guidance and constitutional knowledge to citizens. It uses advanced AI technology to answer legal questions, explain constitutional provisions, and help you understand your rights and responsibilities under Indian law."
    },
    {
      question: "Is the legal advice provided by AI reliable?",
      answer: "While our AI provides accurate information based on verified legal sources, it should be used as a starting point for understanding legal matters. For specific legal cases or critical decisions, we always recommend consulting with a qualified legal professional."
    },
    {
      question: "How secure is my data?",
      answer: "We take security very seriously. All data is encrypted in transit and at rest, user authentication uses secure JWT tokens, and we follow industry best practices for data protection. Your conversations and personal information are never shared with third parties."
    },
    {
      question: "Do I need to pay to use this service?",
      answer: "AI Legal Advisor is currently free to use for all registered users. Simply create an account and start asking your legal questions."
    },
    {
      question: "Can I download the Constitution of India?",
      answer: "Yes! Visit our About Constitution page where you can download the official PDF of the Constitution of India and learn about various constitutional bodies."
    },
    {
      question: "What types of legal questions can I ask?",
      answer: "You can ask questions about constitutional rights, fundamental duties, legal procedures, civil and criminal law basics, and general legal guidance. The AI is trained on a wide range of legal topics relevant to Indian law."
    },
    {
      question: "How accurate are the AI responses?",
      answer: "Our AI is trained on verified legal sources and provides accurate information to the best of its knowledge. However, laws can be complex and subject to interpretation. Always verify critical information with a legal professional."
    },
    {
      question: "Can I access my previous conversations?",
      answer: "Yes, when you're logged in, your chat history is saved and you can refer back to previous conversations at any time."
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[600px] flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src={heroImage} 
            alt="Indian Supreme Court" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/85 to-background/75" />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 text-center">
          <div className="max-w-3xl mx-auto space-y-6">
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight">
              AI-Powered Legal Guidance for Everyone
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Get instant answers to your legal questions, understand your constitutional rights, and access reliable legal knowledge - all powered by advanced AI technology.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button 
                size="lg" 
                className="gap-2" 
                onClick={() => setLocation("/login")}
                data-testid="button-get-started"
              >
                Get Started
                <ChevronRight className="w-4 h-4" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                onClick={() => setLocation("/about-constitution")}
                data-testid="button-learn-more"
              >
                Learn About Constitution
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-card/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Features</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Discover how AI Legal Advisor empowers you with legal knowledge and guidance
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="p-8 hover-elevate transition-all duration-300" data-testid={`card-feature-${index}`}>
                <div className="rounded-lg bg-primary/10 w-12 h-12 flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">How It Works</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Get started with AI Legal Advisor in three simple steps
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {howItWorks.map((step, index) => (
              <div key={index} className="text-center" data-testid={`step-${index}`}>
                <div className="w-16 h-16 rounded-full bg-primary text-primary-foreground text-2xl font-bold flex items-center justify-center mx-auto mb-4">
                  {step.step}
                </div>
                <h3 className="text-2xl font-semibold mb-2">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About AI Legal Advisor Section */}
      <section className="py-24 bg-card/50">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center">
            <h2 className="text-4xl font-bold mb-6">About AI Legal Advisor</h2>
            <div className="prose prose-lg max-w-none text-muted-foreground">
              <p className="text-lg mb-4">
                AI Legal Advisor is an innovative project developed by the students of Government College of Engineering, Aurangabad (GECA), aimed at democratizing access to legal knowledge and constitutional information for all Indian citizens.
              </p>
              <p className="text-lg mb-4">
                Our mission is to bridge the gap between complex legal terminology and everyday citizens by providing an intelligent, easy-to-use platform that answers legal questions in simple language. We believe that understanding one's legal rights and constitutional provisions should not require expensive lawyers or legal expertise.
              </p>
              <p className="text-lg">
                Powered by advanced artificial intelligence and backed by verified legal sources, our system provides reliable guidance on a wide range of legal topics, from fundamental rights to civil procedures, making legal knowledge accessible to everyone.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-muted-foreground">
              Find answers to common questions about AI Legal Advisor
            </p>
          </div>
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border rounded-lg px-6" data-testid={`faq-${index}`}>
                <AccordionTrigger className="text-left font-semibold hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of users who are already using AI Legal Advisor to understand their legal rights
          </p>
          <Button 
            size="lg" 
            variant="secondary" 
            className="gap-2" 
            onClick={() => setLocation("/login")}
            data-testid="button-cta-signup"
          >
            Create Free Account
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      </section>
    </div>
  );
}
