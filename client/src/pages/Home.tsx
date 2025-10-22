import { Link } from "wouter";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import ValueCard from "@/components/ValueCard";
import ProgrammeCard from "@/components/ProgrammeCard";
import { Target, Heart, Lightbulb, Shield, Users, TrendingUp, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import vocationalImage from "@assets/generated_images/Vocational_training_programme_bc46da0a.png";
import literacyImage from "@assets/generated_images/Adult_literacy_programme_fdfc101d.png";
import itImage from "@assets/generated_images/IT_skills_training_5ceaf22e.png";

export default function Home() {
  const values = [
    { icon: Target, title: "Accountability", description: "We take responsibility for our actions and commit to delivering excellence" },
    { icon: Heart, title: "Commitment", description: "Dedicated to empowering communities through quality education" },
    { icon: Lightbulb, title: "Creativity", description: "Innovative approaches to learning and community development" },
    { icon: Shield, title: "Integrity", description: "Upholding the highest standards of honesty and ethical conduct" },
    { icon: Users, title: "Professionalism", description: "Maintaining excellence in all our educational services" },
    { icon: TrendingUp, title: "Transparency", description: "Open and honest communication with all stakeholders" },
  ];

  const featuredProgrammes = [
    {
      id: "1",
      title: "Business Management",
      category: "Vocational Training",
      description: "Learn essential business management skills including financial planning, marketing, and operations management.",
      duration: "12 months",
      imageUrl: vocationalImage,
    },
    {
      id: "2",
      title: "Adult Basic Education",
      category: "Literacy",
      description: "Foundation literacy and numeracy skills for adults seeking to improve their educational qualifications.",
      duration: "6 months",
      imageUrl: literacyImage,
    },
    {
      id: "3",
      title: "Information Technology",
      category: "Skills Programme",
      description: "Computer literacy and IT skills for the modern workplace, from basics to advanced applications.",
      duration: "9 months",
      imageUrl: itImage,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Hero />

        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-6 md:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Vision & Mission</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Building a better future through accessible, quality education
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-16">
              <Card className="border-l-4 border-l-primary">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-semibold mb-4 text-primary">Vision</h3>
                  <p className="text-lg">
                    To be a community needs driven college that brings inspiration and hope to out of school youth and adults.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-chart-2">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-semibold mb-4" style={{ color: 'hsl(var(--chart-2))' }}>Mission</h3>
                  <p className="text-lg">
                    To strengthen our Mpumalanga community through responsive and quality education and training programmes to address local socio-economic and developmental needs.
                  </p>
                </CardContent>
              </Card>
            </div>

            <div className="text-center mb-8">
              <h3 className="text-2xl font-semibold">Our Core Values</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {values.map((value) => (
                <ValueCard key={value.title} {...value} />
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 bg-muted/30">
          <div className="max-w-7xl mx-auto px-6 md:px-8">
            <div className="flex items-center justify-between mb-12">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Programmes</h2>
                <p className="text-xl text-muted-foreground">
                  Explore our diverse range of educational opportunities
                </p>
              </div>
              <Link href="/programmes">
                <a className="hidden md:block">
                  <Button variant="outline" data-testid="button-view-all-programmes">
                    View All Programmes <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </a>
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredProgrammes.map((programme) => (
                <ProgrammeCard key={programme.id} {...programme} />
              ))}
            </div>

            <div className="mt-8 text-center md:hidden">
              <Link href="/programmes">
                <a>
                  <Button variant="outline" data-testid="button-view-all-programmes-mobile">
                    View All Programmes <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </a>
              </Link>
            </div>
          </div>
        </section>

        <section className="py-20 bg-primary text-primary-foreground">
          <div className="max-w-7xl mx-auto px-6 md:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Start Your Journey?</h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
              Join thousands of students who have transformed their lives through education
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/enrol">
                <a>
                  <Button size="lg" className="bg-white text-primary hover:bg-white/90" data-testid="button-cta-enrol">
                    Enrol Now
                  </Button>
                </a>
              </Link>
              <Link href="/centres">
                <a>
                  <Button size="lg" variant="outline" className="border-2 border-white text-white bg-white/10 backdrop-blur-md" data-testid="button-cta-centres">
                    Find a Centre Near You
                  </Button>
                </a>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
