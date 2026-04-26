"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FeatureCardTwentySeven from '@/components/sections/feature/FeatureCardTwentySeven';
import FooterMedia from '@/components/sections/footer/FooterMedia';
import HeroCarouselLogo from '@/components/sections/hero/heroCarouselLogo/HeroCarouselLogo';
import MetricCardOne from '@/components/sections/metrics/MetricCardOne';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import TestimonialAboutCard from '@/components/sections/about/TestimonialAboutCard';
import TestimonialCardSix from '@/components/sections/testimonial/TestimonialCardSix';
import { Box, MessageSquare, ShieldCheck, Star } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="bounce-effect"
        defaultTextAnimation="reveal-blur"
        borderRadius="soft"
        contentWidth="compact"
        sizing="mediumSizeLargeTitles"
        background="floatingGradient"
        cardStyle="subtle-shadow"
        primaryButtonStyle="shadow"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "Categories",
          id: "products",
        },
        {
          name: "Reviews",
          id: "testimonials",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Rakesh Retails"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroCarouselLogo
      logoText="Rakesh Retails Narela"
      description="Trusted by 70+ happy customers with 4.8 star rating. Best prices on mobiles and home appliances in Narela."
      buttons={[
        {
          text: "Call Now",
          href: "tel:+911141047835",
        },
        {
          text: "Get Best Deal",
          href: "#contact",
        },
      ]}
      slides={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/old-boards-with-blurred-shopping-mall_1253-45.jpg",
          imageAlt: "Storefront",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/young-couple-medical-masks-looking-kitchen-appliances-mall_93675-134117.jpg",
          imageAlt: "Showroom",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/business_23-2148006299.jpg",
          imageAlt: "Appliances",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/low-carbon-footprint-eco-food_482257-96781.jpg",
          imageAlt: "Mobiles",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/bar-concept_23-2147798028.jpg",
          imageAlt: "Accessories",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TestimonialAboutCard
      useInvertedBackground={true}
      tag="About Us"
      title="Your Trusted Local Electronics Hub"
      description="At Rakesh Retails, we bring top-tier technology and home appliances right to your doorstep in Narela. We focus on genuine products and unmatched customer experience."
      subdescription="With a 4.8 star rating and over 70 reviews, we have become the go-to shop for local residents looking for value and trust."
      icon={ShieldCheck}
      imageSrc="http://img.b2bpic.net/free-photo/indian-couple-performs-transactions-from-bank-atm_627829-12289.jpg"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentySeven
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          id: "f1",
          title: "Best Price Guarantee",
          descriptions: [
            "We ensure competitive pricing for all products.",
          ],
          imageSrc: "http://img.b2bpic.net/free-vector/25-eyecatching-super-sale-banners-email-campaigns_1142-20794.jpg",
        },
        {
          id: "f2",
          title: "Genuine Products",
          descriptions: [
            "Only authentic and authorized electronics.",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-round-mystery-box_23-2149516474.jpg",
        },
        {
          id: "f3",
          title: "Friendly Support",
          descriptions: [
            "Staff behavior that puts customers first.",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-woman-delivering-pack_23-2149035940.jpg",
        },
        {
          id: "f4",
          title: "Local Delivery",
          descriptions: [
            "Quick delivery within Narela and surrounding areas.",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/people-bringing-supplies-neighbors_23-2149139793.jpg",
        },
        {
          id: "f5",
          title: "Expert Advice",
          descriptions: [
            "Our knowledgeable staff helps you pick the right tech.",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-woman-buying-product_23-2149081076.jpg",
        },
      ]}
      title="Why Choose Us?"
      description="We stand by our commitments to bring you the best deals without compromising on service or quality."
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={true}
      products={[
        {
          id: "p1",
          brand: "Samsung",
          name: "Smartphones",
          price: "Enquire Now",
          rating: 5,
          reviewCount: "50",
          imageSrc: "http://img.b2bpic.net/free-photo/minimal-style-device-screen_23-2151913295.jpg",
        },
        {
          id: "p2",
          brand: "LG",
          name: "Refrigerators",
          price: "Enquire Now",
          rating: 4,
          reviewCount: "30",
          imageSrc: "http://img.b2bpic.net/free-photo/modern-kitchen-interior-with-stainless-steel-appliances-wood-cabinets_9975-33042.jpg",
        },
        {
          id: "p3",
          brand: "Whirlpool",
          name: "Washing Machines",
          price: "Enquire Now",
          rating: 5,
          reviewCount: "25",
          imageSrc: "http://img.b2bpic.net/free-photo/abstract-blur-furniture-shop-store-interior_1203-8586.jpg",
        },
        {
          id: "p4",
          brand: "Sony",
          name: "Smart TVs",
          price: "Enquire Now",
          rating: 5,
          reviewCount: "40",
          imageSrc: "http://img.b2bpic.net/free-photo/photovoltaics-factory-manager-talking-with-employee-using-green-screen-pc_482257-118079.jpg",
        },
        {
          id: "p5",
          brand: "Panasonic",
          name: "Microwaves",
          price: "Enquire Now",
          rating: 4,
          reviewCount: "20",
          imageSrc: "http://img.b2bpic.net/free-photo/healthy-breakfast-concept-with-modern-woman_23-2148115852.jpg",
        },
        {
          id: "p6",
          brand: "Daikin",
          name: "Air Conditioners",
          price: "Enquire Now",
          rating: 5,
          reviewCount: "35",
          imageSrc: "http://img.b2bpic.net/free-photo/diffuse-hall-with-glass_1203-851.jpg",
        },
      ]}
      title="Popular Categories"
      description="Explore our wide range of electronics and home appliances."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "4.8",
          title: "Rating",
          description: "Avg customer rating",
          icon: Star,
        },
        {
          id: "m2",
          value: "70+",
          title: "Reviews",
          description: "Happy local buyers",
          icon: MessageSquare,
        },
        {
          id: "m3",
          value: "100+",
          title: "Appliances",
          description: "Available stock",
          icon: Box,
        },
      ]}
      title="Store Achievements"
      description="Growing trust across Narela."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSix
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "t1",
          name: "Rahul Verma",
          handle: "Local Resident",
          testimonial: "Best price and best service in Gautam Colony.",
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-man-woman-holding-speech-bubble-with-various-type-emoticons_23-2147849477.jpg",
        },
        {
          id: "t2",
          name: "Anita Sharma",
          handle: "Customer",
          testimonial: "Staff behaviour is very polite and helpful.",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-man-going-out-shopping-various-consumer-goods_23-2151669813.jpg",
        },
        {
          id: "t3",
          name: "Vikram Singh",
          handle: "Local Resident",
          testimonial: "Best prices in home appliances, truly satisfied.",
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-african-american-woman-cafe_273609-5292.jpg",
        },
        {
          id: "t4",
          name: "Priya Gupta",
          handle: "Customer",
          testimonial: "Genuine products and reliable store.",
          imageSrc: "http://img.b2bpic.net/free-photo/supportive-cute-blond-girlfriend-cheering-liking-interesting-concept-cool-idea-thumbsup-smiling_1258-229510.jpg",
        },
        {
          id: "t5",
          name: "Amit Kumar",
          handle: "Local Resident",
          testimonial: "Quick delivery and helpful staff. Highly recommend.",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-beautiful-woman-with-shopping-bags_329181-18722.jpg",
        },
      ]}
      title="Customer Stories"
      description="What Narela residents say about us."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={false}
      background={{
        variant: "gradient-bars",
      }}
      tag="Contact Us"
      title="Get the Best Deal Today"
      description="Leave your details and we will call you with the latest offers and pricing."
      imageSrc="http://img.b2bpic.net/free-photo/girl-is-shopping_1321-366.jpg"
      mediaPosition="left"
      buttonText="Enquire Now"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterMedia
      imageSrc="http://img.b2bpic.net/free-photo/front-view-apartment-building-city_23-2148814172.jpg"
      logoText="Rakesh Retails Narela"
      columns={[
        {
          title: "Location",
          items: [
            {
              label: "H, 10A, Safiabad Rd",
              href: "#",
            },
            {
              label: "Gautam Colony, Narela",
              href: "#",
            },
            {
              label: "Delhi, 110040",
              href: "#",
            },
          ],
        },
        {
          title: "Contact",
          items: [
            {
              label: "Call: 011 4104 7835",
              href: "tel:+911141047835",
            },
            {
              label: "Open until 9 PM",
              href: "#",
            },
          ],
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
