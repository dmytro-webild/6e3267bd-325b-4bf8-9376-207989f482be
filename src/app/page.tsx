"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FeatureCardTwentyOne from '@/components/sections/feature/FeatureCardTwentyOne';
import FooterCard from '@/components/sections/footer/FooterCard';
import HeroLogoBillboard from '@/components/sections/hero/HeroLogoBillboard';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import SplitAbout from '@/components/sections/about/SplitAbout';
import TestimonialCardSix from '@/components/sections/testimonial/TestimonialCardSix';
import { Bookmark, Code, Facebook, Instagram, MapPin, Share2 } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-shift"
        defaultTextAnimation="reveal-blur"
        borderRadius="pill"
        contentWidth="medium"
        sizing="largeSizeMediumTitles"
        background="circleGradient"
        cardStyle="gradient-mesh"
        primaryButtonStyle="primary-glow"
        secondaryButtonStyle="solid"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Endereço",
          id: "address",
        },
        {
          name: "Informações",
          id: "info",
        },
        {
          name: "Ações",
          id: "actions",
        },
        {
          name: "Avaliações",
          id: "reviews",
        },
      ]}
      brandName="Parque Itapê"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroLogoBillboard
      background="circleGradient"
      logoText="Parque Itapê"
      description="Supermercado - ⭐ 4,0 (2 avaliações)"
      buttons={[
        {
          text: "Ver Rotas",
          href: "#actions",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-vector/flat-e-commerce-logo-collection_23-2148934482.jpg"
      imageAlt="Logo do Supermercado Parque Itapê"
      mediaAnimation="reveal-blur"
    />
  </div>

  <div id="address" data-section="address">
      <SplitAbout
      textboxLayout="default"
      useInvertedBackground={false}
      title="📍 Endereço e Código Plus"
      description="Localizado em Itapetininga, SP, o Parque Itapê oferece conveniência e qualidade para suas compras diárias. Encontre-nos facilmente!"
      bulletPoints={[
        {
          title: "Endereço Completo",
          description: "Av José Pereira dos Santos Junior, N° 503, Parque Itapê, Itapetininga - SP",
          icon: MapPin,
        },
        {
          title: "Código Plus",
          description: "CWP8+75 Itapetininga, São Paulo",
          icon: Code,
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-vector/map-rome-with-flat-design_23-2147637264.jpg"
      imageAlt="Mapa com localização do Parque Itapê"
      mediaAnimation="reveal-blur"
    />
  </div>

  <div id="info" data-section="info">
      <FeatureCardTwentyOne
      useInvertedBackground={true}
      title="📋 Informações Essenciais"
      description="Fique por dentro dos detalhes para planejar sua visita ao Parque Itapê. Estamos aqui para ajudar!"
      accordionItems={[
        {
          id: "1",
          title: "Horário de Funcionamento",
          content: "Não informado. Por favor, entre em contato diretamente para obter os horários atualizados.",
        },
        {
          id: "2",
          title: "Telefone para Contato",
          content: "Não informado. Sugerimos verificar em listas telefônicas locais ou Google Maps.",
        },
        {
          id: "3",
          title: "Website Oficial",
          content: "Não informado. Este site serve como um ponto de referência para informações básicas.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-vector/flat-call-center-avatar-collection_23-2147939871.jpg"
      imageAlt="Ilustração de informações de supermercado"
      mediaAnimation="reveal-blur"
    />
  </div>

  <div id="reviews" data-section="reviews">
      <TestimonialCardSix
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Elivelton Dias de Carvalho",
          handle: "Local Guide",
          testimonial: "Ótimo lugar para fazer compras! Sempre encontro tudo o que preciso com facilidade.",
          imageSrc: "http://img.b2bpic.net/free-photo/crazy-sports-man-funny-expression_1194-3317.jpg",
        },
        {
          id: "2",
          name: "Robson Mattos",
          handle: "Cliente Satisfeito",
          testimonial: "Atendimento excelente e produtos frescos. Recomendo o Parque Itapê a todos!",
          imageSrc: "http://img.b2bpic.net/free-photo/happy-overjoyed-woman-rejoicing-her-success_74855-3513.jpg",
        },
        {
          id: "3",
          name: "Maria Silva",
          handle: "Moradora Local",
          testimonial: "Um supermercado completo, com boa variedade e preços justos. Virei cliente!",
          imageSrc: "http://img.b2bpic.net/free-photo/young-handsome-man-beige-turtleneck-smiling-broadly-showing-teeth_141793-55127.jpg",
        },
        {
          id: "4",
          name: "João Pereira",
          handle: "Visitante Casual",
          testimonial: "Localização conveniente e ambiente organizado. Uma ótima opção para as compras do dia a dia.",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-beautiful-young-redhead-caucasian-woman-smiling-cheerfully_273609-9095.jpg",
        },
      ]}
      title="⭐ O que dizem nossos clientes"
      description="A satisfação dos nossos clientes é a nossa prioridade. Veja as experiências de quem já visitou o Parque Itapê."
    />
  </div>

  <div id="actions" data-section="actions">
      <ContactCTA
      useInvertedBackground={true}
      background="circleGradient"
      tag="Ações Rápidas"
      title="Conecte-se com o Parque Itapê"
      description="Facilite sua visita ou compartilhe nossa localização com amigos e familiares com apenas um clique."
      buttons={[
        {
          text: "Ver Rotas",
          href: "https://www.google.com/maps/dir/?api=1&destination=Av+José+Pereira+dos+Santos+Junior,+N°+503,+Parque+Itapê,+Itapetininga+-+SP",
          icon: MapPin,
        },
        {
          text: "Salvar Local",
          href: "#",
          icon: Bookmark,
        },
        {
          text: "Compartilhar",
          href: "#",
          icon: Share2,
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterCard
      logoText="Parque Itapê"
      copyrightText="© 2024 Parque Itapê. Todos os direitos reservados."
      socialLinks={[
        {
          icon: Instagram,
          href: "#",
          ariaLabel: "Instagram",
        },
        {
          icon: Facebook,
          href: "#",
          ariaLabel: "Facebook",
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
