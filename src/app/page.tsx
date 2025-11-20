"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import HeroCarouselLogo from '@/components/sections/hero/heroCarouselLogo/HeroCarouselLogo';
import AboutFeature from '@/components/sections/about/AboutFeature';
import FeatureCardSix from '@/components/sections/feature/FeatureCardSix';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import TeamCardTwo from '@/components/sections/team/TeamCardTwo';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import FaqBase from '@/components/sections/faq/FaqBase';
import BlogCardOne from '@/components/sections/blog/BlogCardOne';
import ContactCenterForm from '@/components/sections/contact/ContactCenterForm';
import FooterSocial from '@/components/sections/footer/FooterSocial';
import { Zap, Target, Trophy, Users, Twitter, Instagram, Youtube, Facebook } from 'lucide-react';

export default function F1TeamsPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="text-stagger"
      defaultTextAnimation="entrance-slide"
      borderRadius="rounded"
      contentWidth="medium"
      sizing="medium"
      background="circleGradient"
      cardStyle="glass-flat"
      primaryButtonStyle="gradient"
      secondaryButtonStyle="outline"
      showBlurBottom={false}
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingOverlay
          navItems={[
            { name: "Teams", id: "teams" },
            { name: "Drivers", id: "drivers" },
            { name: "Cars", id: "cars" },
            { name: "Stats", id: "stats" },
            { name: "News", id: "news" },
            { name: "Contact", id: "contact" }
          ]}
          brandName="F1 Teams Hub"
          button={{
            text: "Latest Results",
            href: "https://formula1.com"
          }}
        />
      </div>
      
      <div id="hero" data-section="hero">
        <HeroCarouselLogo
          logoText="F1 TEAMS"
          description="Experience the ultimate Formula 1 teams showcase featuring detailed information about every constructor, their cars, drivers, and championship performance"
          buttons={[
            { text: "Explore Teams", href: "teams" },
            { text: "Latest News", href: "news" }
          ]}
          slides={[
            { imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34kFQ1mvageIxtFsoHwjFOCooyh/uploaded-1763648390007-abe46qxr.jpg", imageAlt: "Formula 1 Red Bull Racing Car" },
            { imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34kFQ1mvageIxtFsoHwjFOCooyh/uploaded-1763648391389-kac1w8h5.jpg", imageAlt: "Formula 1 Mercedes Car" },
            { imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34kFQ1mvageIxtFsoHwjFOCooyh/uploaded-1763648392493-bmxdv80y.jpg", imageAlt: "Formula 1 Ferrari Car" },
            { imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34kFQ1mvageIxtFsoHwjFOCooyh/uploaded-1763648393449-8aj8kj4w.jpg", imageAlt: "Formula 1 McLaren Car" }
          ]}
          autoplayDelay={4000}
        />
      </div>
      
      <div id="about" data-section="about">
        <AboutFeature
          title="Formula 1 is the pinnacle of motorsport, where cutting-edge technology meets human skill and determination in the pursuit of racing excellence."
          features={[
            {
              icon: Zap,
              title: "Speed & Performance",
              description: "Witness cars that can accelerate from 0-100 km/h in just 2.6 seconds, reaching top speeds of over 350 km/h on the world's most challenging circuits."
            },
            {
              icon: Target,
              title: "Precision Engineering",
              description: "Every component is meticulously designed and tested, from advanced aerodynamics to hybrid power units producing over 1000 horsepower."
            },
            {
              icon: Trophy,
              title: "Championship Glory",
              description: "Ten teams compete across 23 races worldwide for the ultimate prize - the Formula 1 World Drivers' and Constructors' Championships."
            },
            {
              icon: Users,
              title: "Elite Athletes",
              description: "The world's best drivers push themselves and their machines to the absolute limit, demonstrating incredible skill, courage, and racecraft."
            }
          ]}
        />
      </div>
      
      <div id="feature" data-section="feature">
        <FeatureCardSix
          title="F1 Team Elements"
          description="Discover the key components that make each Formula 1 team unique and competitive"
          tag="Team Features"
          textboxLayout="default"
          features={[
            {
              id: 1,
              title: "Team Strategy & Management",
              description: "Strategic decision-making during races, pit stop coordination, tire strategy, and fuel management that can make the difference between victory and defeat.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34kFQ1mvageIxtFsoHwjFOCooyh/uploaded-1763648395777-bufbrxq5.jpg",
              imageAlt: "F1 team strategy and pit stop management"
            },
            {
              id: 2,
              title: "Advanced Aerodynamics",
              description: "Sophisticated wind tunnel testing and computational fluid dynamics to optimize downforce, reduce drag, and maximize performance on different track configurations.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34kFQ1mvageIxtFsoHwjFOCooyh/uploaded-1763648397118-p25xgyl6.jpg",
              imageAlt: "F1 car aerodynamics and wind tunnel testing"
            },
            {
              id: 3,
              title: "Driver Excellence",
              description: "Elite drivers with exceptional reflexes, racecraft, and the mental fortitude to perform under extreme pressure at speeds exceeding 300 km/h.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34kFQ1mvageIxtFsoHwjFOCooyh/uploaded-1763648398320-4hvblsji.jpg",
              imageAlt: "F1 driver skills and racing excellence"
            }
          ]}
        />
      </div>
      
      <div id="product" data-section="product">
        <ProductCardOne
          title="2024 F1 Cars"
          description="Explore the cutting-edge racing machines from this season's championship"
          tag="Current Season"
          textboxLayout="default"
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          products={[
            {
              id: "rb19",
              name: "Red Bull RB19",
              price: "Championship Leader",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34kFQ1mvageIxtFsoHwjFOCooyh/uploaded-1763648399986-rxt1i05k.jpg",
              imageAlt: "Red Bull RB19 Formula 1 Car",
              onProductClick: () => console.log('Viewing Red Bull RB19 details')
            },
            {
              id: "w14",
              name: "Mercedes W14",
              price: "Silver Arrow",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34kFQ1mvageIxtFsoHwjFOCooyh/uploaded-1763648401639-kudfwhq3.jpg",
              imageAlt: "Mercedes W14 Formula 1 Car",
              onProductClick: () => console.log('Viewing Mercedes W14 details')
            },
            {
              id: "sf23",
              name: "Ferrari SF-23",
              price: "Prancing Horse",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34kFQ1mvageIxtFsoHwjFOCooyh/uploaded-1763648402765-xo6mfjzo.jpg",
              imageAlt: "Ferrari SF-23 Formula 1 Car",
              onProductClick: () => console.log('Viewing Ferrari SF-23 details')
            }
          ]}
        />
      </div>
      
      <div id="team" data-section="team">
        <TeamCardTwo
          title="Championship Drivers"
          description="Meet the elite drivers competing for the 2024 Formula 1 World Championship"
          tag="Current Season"
          textboxLayout="default"
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          members={[
            {
              id: "verstappen",
              name: "Max Verstappen",
              role: "World Champion",
              description: "Three-time Formula 1 World Champion from Netherlands, driving for Red Bull Racing with exceptional race craft and speed.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34kFQ1mvageIxtFsoHwjFOCooyh/uploaded-1763648404198-mx0uqazj.jpg",
              imageAlt: "Max Verstappen Formula 1 Driver",
              socialLinks: [
                { icon: Twitter, url: "https://twitter.com/max33verstappen" },
                { icon: Instagram, url: "https://instagram.com/maxverstappen1" }
              ]
            },
            {
              id: "hamilton",
              name: "Lewis Hamilton",
              role: "7x World Champion",
              description: "Seven-time Formula 1 World Champion from Great Britain, driving for Mercedes with unmatched experience and racecraft.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34kFQ1mvageIxtFsoHwjFOCooyh/uploaded-1763648405425-jpsmvnsa.jpg",
              imageAlt: "Lewis Hamilton Formula 1 Driver",
              socialLinks: [
                { icon: Twitter, url: "https://twitter.com/LewisHamilton" },
                { icon: Instagram, url: "https://instagram.com/lewishamilton" }
              ]
            },
            {
              id: "leclerc",
              name: "Charles Leclerc",
              role: "Ferrari Driver",
              description: "Talented driver from Monaco representing Ferrari, known for his speed and determination on the track.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34kFQ1mvageIxtFsoHwjFOCooyh/uploaded-1763648406771-68rkqym2.jpg",
              imageAlt: "Charles Leclerc Formula 1 Driver",
              socialLinks: [
                { icon: Twitter, url: "https://twitter.com/Charles_Leclerc" },
                { icon: Instagram, url: "https://instagram.com/charles_leclerc" }
              ]
            },
            {
              id: "norris",
              name: "Lando Norris",
              role: "McLaren Driver",
              description: "Rising star from Great Britain driving for McLaren, bringing youth, speed, and enthusiasm to Formula 1.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34kFQ1mvageIxtFsoHwjFOCooyh/uploaded-1763648408090-j8fgdidb.jpg",
              imageAlt: "Lando Norris Formula 1 Driver",
              socialLinks: [
                { icon: Twitter, url: "https://twitter.com/LandoNorris" },
                { icon: Instagram, url: "https://instagram.com/landonorris" }
              ]
            }
          ]}
        />
      </div>
      
      <div id="testimonial" data-section="testimonial">
        <TestimonialCardOne
          title="F1 Fan Experiences"
          description="Hear from passionate Formula 1 fans around the world"
          tag="Fan Reviews"
          textboxLayout="default"
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          testimonials={[
            {
              id: "1",
              name: "Marco Rodriguez",
              role: "F1 Enthusiast",
              company: "Madrid, Spain",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34kFQ1mvageIxtFsoHwjFOCooyh/uploaded-1763648409226-5q5189ys.jpg",
              imageAlt: "Marco Rodriguez F1 Fan"
            },
            {
              id: "2",
              name: "Sarah Chen",
              role: "Racing Analyst",
              company: "Singapore",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34kFQ1mvageIxtFsoHwjFOCooyh/uploaded-1763648410904-0bvfa505.jpg",
              imageAlt: "Sarah Chen F1 Fan"
            },
            {
              id: "3",
              name: "James Thompson",
              role: "Motorsport Journalist",
              company: "London, UK",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34kFQ1mvageIxtFsoHwjFOCooyh/uploaded-1763648411903-ke8yman2.jpg",
              imageAlt: "James Thompson F1 Fan"
            },
            {
              id: "4",
              name: "Emma Wilson",
              role: "F1 Student",
              company: "Melbourne, Australia",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34kFQ1mvageIxtFsoHwjFOCooyh/uploaded-1763648412902-9t5zefbd.jpg",
              imageAlt: "Emma Wilson Young F1 Fan"
            }
          ]}
        />
      </div>
      
      <div id="socialProof" data-section="socialProof">
        <SocialProofOne
          title="Official F1 Partners"
          description="Trusted by the world's leading brands in Formula 1"
          tag="Sponsors"
          textboxLayout="default"
          logos={[
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34kFQ1mvageIxtFsoHwjFOCooyh/uploaded-1763648413943-kcs96oyl.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34kFQ1mvageIxtFsoHwjFOCooyh/uploaded-1763648415155-q1kcr0qv.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34kFQ1mvageIxtFsoHwjFOCooyh/uploaded-1763648416075-n1ubwulz.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34kFQ1mvageIxtFsoHwjFOCooyh/uploaded-1763648417330-dvpy5eln.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34kFQ1mvageIxtFsoHwjFOCooyh/uploaded-1763648418160-pv650efo.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34kFQ1mvageIxtFsoHwjFOCooyh/uploaded-1763648419457-otut1xsr.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34kFQ1mvageIxtFsoHwjFOCooyh/uploaded-1763648420593-1tigrrf6.jpg"
          ]}
          speed={35}
          showCard={true}
        />
      </div>
      
      <div id="faq" data-section="faq">
        <FaqBase
          title="Formula 1 FAQ"
          description="Common questions about Formula 1 teams, drivers, and racing"
          tag="Help Center"
          textboxLayout="default"
          faqs={[
            {
              id: "1",
              title: "How many teams compete in Formula 1?",
              content: "There are currently 10 teams competing in Formula 1, each fielding two cars for a total of 20 drivers on the grid. Teams include Mercedes, Red Bull Racing, Ferrari, McLaren, Alpine, Aston Martin, Williams, AlphaTauri, Alfa Romeo, and Haas."
            },
            {
              id: "2",
              title: "What makes F1 cars so fast?",
              content: "F1 cars combine lightweight carbon fiber construction, powerful hybrid engines producing over 1000hp, advanced aerodynamics for downforce, and cutting-edge technology. They can accelerate from 0-100 km/h in 2.6 seconds and reach speeds over 350 km/h."
            },
            {
              id: "3",
              title: "How do F1 championships work?",
              content: "There are two championships: the Drivers' Championship (individual drivers) and the Constructors' Championship (teams). Points are awarded based on finishing positions in each race, with the winner receiving 25 points. The driver and team with the most points at season end wins their respective championship."
            },
            {
              id: "4",
              title: "What is the role of pit stops in F1?",
              content: "Pit stops are crucial strategic moments where teams change tires, make adjustments, and sometimes repair damage. A typical tire change takes 2-3 seconds. Teams must use at least two different tire compounds during a race, making pit stop timing and strategy vital for race success."
            }
          ]}
          animationType="smooth"
        />
      </div>
      
      <div id="blog" data-section="blog">
        <BlogCardOne
          title="Latest F1 News"
          description="Stay updated with the latest Formula 1 news, race results, and team updates"
          tag="F1 News"
          textboxLayout="default"
          animationType="slide-up"
          blogs={[
            {
              id: "1",
              category: "Race Results",
              title: "Championship Battle Intensifies",
              excerpt: "Latest race results show tight competition between top teams as championship fight continues",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34kFQ1mvageIxtFsoHwjFOCooyh/uploaded-1763648421645-epjktd30.jpg",
              imageAlt: "F1 Championship Battle News",
              authorName: "David Wilson",
              authorAvatar: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34kFQ1mvageIxtFsoHwjFOCooyh/uploaded-1763648411903-ke8yman2.jpg",
              date: "15 Nov 2024",
              onBlogClick: () => console.log('Reading championship battle article')
            },
            {
              id: "2",
              title: "Podium Celebrations & Results",
              category: "Highlights",
              excerpt: "Spectacular podium celebrations and key race moments from the latest Formula 1 Grand Prix",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34kFQ1mvageIxtFsoHwjFOCooyh/uploaded-1763648422938-ff8xfgj6.jpg",
              imageAlt: "F1 Podium Celebrations",
              authorName: "Sarah Chen",
              authorAvatar: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34kFQ1mvageIxtFsoHwjFOCooyh/uploaded-1763648410904-0bvfa505.jpg",
              date: "12 Nov 2024",
              onBlogClick: () => console.log('Reading podium celebrations article')
            },
            {
              id: "3",
              category: "Technical",
              title: "2024 Regulation Changes Impact",
              excerpt: "How new technical regulations are affecting car performance and team strategies this season",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34kFQ1mvageIxtFsoHwjFOCooyh/uploaded-1763648424199-8hif0pp6.jpg",
              imageAlt: "F1 Technical Regulations",
              authorName: "Marco Rodriguez",
              authorAvatar: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34kFQ1mvageIxtFsoHwjFOCooyh/uploaded-1763648409226-5q5189ys.jpg",
              date: "08 Nov 2024",
              onBlogClick: () => console.log('Reading technical regulations article')
            }
          ]}
        />
      </div>
      
      <div id="contact" data-section="contact">
        <ContactCenterForm
          title="Connect with F1 Teams Hub"
          description="Get in touch with us for the latest Formula 1 updates, team information, or partnership opportunities. We're here to fuel your passion for racing."
          inputs={[
            { name: "name", type: "text", placeholder: "Your Name", required: true },
            { name: "email", type: "email", placeholder: "Email Address", required: true },
            { name: "team", type: "text", placeholder: "Favorite F1 Team (Optional)", required: false }
          ]}
          textarea={{
            name: "message",
            placeholder: "Tell us about your F1 interests or questions...",
            rows: 5,
            required: true
          }}
          buttonText="Send Message"
          onSubmit={(data) => console.log('F1 contact form submitted:', data)}
        />
      </div>
      
      <div id="footer" data-section="footer">
        <FooterSocial
          logoText="F1 Teams Hub"
          columns={[
            {
              title: "Teams",
              items: [
                { label: "Red Bull Racing", href: "redbull" },
                { label: "Mercedes", href: "mercedes" },
                { label: "Ferrari", href: "ferrari" },
                { label: "McLaren", href: "mclaren" }
              ]
            },
            {
              title: "Championship",
              items: [
                { label: "Drivers Standings", href: "drivers" },
                { label: "Constructors", href: "constructors" },
                { label: "Race Calendar", href: "calendar" },
                { label: "Results", href: "results" }
              ]
            },
            {
              title: "Racing",
              items: [
                { label: "Live Timing", href: "timing" },
                { label: "Track Guides", href: "tracks" },
                { label: "Technical Info", href: "technical" },
                { label: "Statistics", href: "stats" }
              ]
            },
            {
              title: "Resources",
              items: [
                { label: "F1 News", href: "news" },
                { label: "Race Highlights", href: "highlights" },
                { label: "Driver Profiles", href: "profiles" },
                { label: "Team History", href: "history" }
              ]
            }
          ]}
          socialLinks={[
            { icon: Twitter, href: "https://twitter.com/F1", ariaLabel: "Follow F1 on Twitter" },
            { icon: Instagram, href: "https://instagram.com/f1", ariaLabel: "Follow F1 on Instagram" },
            { icon: Youtube, href: "https://youtube.com/F1", ariaLabel: "Subscribe F1 YouTube" },
            { icon: Facebook, href: "https://facebook.com/Formula1", ariaLabel: "Like F1 on Facebook" }
          ]}
          copyrightText="© 2024 F1 Teams Hub. All rights reserved."
        />
      </div>
    </ThemeProvider>
  );
}