import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SITE_NAME, SITE_PHONE } from "../_lib/site";
import "./privacidade.css";

const UPDATED_AT = "2 de dezembro de 2026";
const WHATSAPP_URL = "https://wa.me/5567991593756?text=Ol%C3%A1%2C%20tenho%20uma%20d%C3%BAvida%20sobre%20os%20meus%20dados.";

export const metadata: Metadata = {
  title: "Política de Privacidade e Uso de Dados | Espindola Studio",
  description:
    "Como a Espindola Studio coleta, usa e protege os dados informados no site e nos formulários, conforme a Lei Geral de Proteção de Dados (LGPD).",
  alternates: { canonical: "/politica-de-privacidade" },
};

const sections: { id: string; title: string; body: React.ReactNode }[] = [
  {
    id: "quem-somos",
    title: "1. Quem é o responsável pelos seus dados",
    body: (
      <p>
        Este site é da {SITE_NAME}, com sede em Campo Grande, MS. Somos os responsáveis (controladores) pelos dados
        pessoais coletados aqui, nos termos da Lei nº 13.709/2018, a Lei Geral de Proteção de Dados (LGPD).
      </p>
    ),
  },
  {
    id: "dados-coletados",
    title: "2. Quais dados coletamos",
    body: (
      <>
        <p>
          <strong>Dados que você informa nos formulários.</strong> Quando você preenche um formulário do site (por
          exemplo, o de tráfego pago ou o de loja virtual), coletamos as respostas que você digita ou escolhe:
        </p>
        <ul>
          <li>nome, número de WhatsApp, e-mail e @ do Instagram;</li>
          <li>
            informações sobre o seu negócio, como segmento, faturamento mensal aproximado, momento da empresa e
            interesse em contratar.
          </li>
        </ul>
        <p>
          <strong>Dados de navegação.</strong> Ao visitar o site, ferramentas de medição registram automaticamente
          informações como páginas visitadas, origem do acesso (por exemplo, um anúncio), tipo de navegador e
          dispositivo, endereço IP e ações realizadas, como o envio de um formulário.
        </p>
        <p>
          <strong>Gravações de sessão e mapas de calor.</strong> Usamos o Microsoft Clarity para ver, de forma
          agregada, como as pessoas navegam: cliques, rolagem e movimentos na página, além de em que pergunta de um
          formulário a pessoa parou. O que você digita nos campos dos formulários (nome, telefone, e-mail e demais
          respostas escritas) fica oculto nessas gravações.
        </p>
        <p>
          Não coletamos dados sensíveis (como saúde, religião ou origem racial) nem dados de pagamento.
        </p>
      </>
    ),
  },
  {
    id: "finalidades",
    title: "3. Para que usamos os seus dados",
    body: (
      <ul>
        <li>entrar em contato com você pelo WhatsApp ou e-mail sobre o serviço que você pediu;</li>
        <li>entender o momento do seu negócio e preparar um diagnóstico ou orçamento;</li>
        <li>medir o resultado das nossas campanhas e anúncios e melhorar o site;</li>
        <li>mostrar anúncios mais relevantes da {SITE_NAME} nas redes sociais e no Google.</li>
      </ul>
    ),
  },
  {
    id: "bases-legais",
    title: "4. Bases legais",
    body: (
      <p>
        Tratamos os dados dos formulários para atender o seu pedido de contato e de orçamento (procedimentos
        preliminares a um contrato, art. 7º, V, da LGPD) e com base no seu consentimento ao enviar as respostas. Os
        dados de navegação e de medição de anúncios são tratados com base no nosso legítimo interesse em divulgar e
        melhorar os nossos serviços (art. 7º, IX), sempre respeitando os seus direitos.
      </p>
    ),
  },
  {
    id: "compartilhamento",
    title: "5. Com quem compartilhamos",
    body: (
      <>
        <p>Não vendemos os seus dados. Eles são compartilhados apenas com ferramentas que usamos para operar:</p>
        <ul>
          <li>
            <strong>Hospedagem e automação:</strong> o servidor do site e a nossa ferramenta de automação, que recebe
            as respostas dos formulários e avisa a nossa equipe pelo WhatsApp;
          </li>
          <li>
            <strong>Medição e anúncios:</strong> Google Tag Manager, Google Analytics, Pixel da Meta (Facebook e
            Instagram) e Microsoft Clarity, que registram visitas, comportamento na página e conversões para medir e
            otimizar o site e os anúncios;
          </li>
          <li>
            <strong>Autoridades:</strong> quando exigido por lei ou ordem judicial.
          </li>
        </ul>
        <p>
          Algumas dessas empresas podem armazenar dados fora do Brasil, seguindo as próprias políticas de privacidade e
          as salvaguardas previstas na LGPD.
        </p>
      </>
    ),
  },
  {
    id: "cookies",
    title: "6. Cookies e armazenamento no navegador",
    body: (
      <>
        <p>
          O site usa cookies e tecnologias parecidas das ferramentas de medição citadas acima (Google, Meta e
          Microsoft Clarity) para contar visitas, entender como o site é usado e saber quais anúncios trazem
          contatos.
        </p>
        <p>
          Os formulários também guardam no seu próprio navegador as respostas que você já deu, por até 7 dias, para
          que você não perca o progresso se recarregar a página. Essas respostas ficam apenas no seu aparelho até
          você enviar o formulário, e são apagadas quando ele é concluído.
        </p>
        <p>
          Você pode bloquear ou apagar cookies nas configurações do seu navegador. Isso não impede o uso do site, mas
          pode afetar algumas medições.
        </p>
      </>
    ),
  },
  {
    id: "retencao",
    title: "7. Por quanto tempo guardamos",
    body: (
      <p>
        Guardamos os dados dos formulários enquanto houver relacionamento comercial ou interesse no contato, e por até
        5 anos depois do último contato, para cumprir obrigações legais e nos defender em eventuais processos. Depois
        disso, os dados são apagados ou tornados anônimos. Você pode pedir a exclusão antes disso, como explicado
        abaixo.
      </p>
    ),
  },
  {
    id: "direitos",
    title: "8. Os seus direitos",
    body: (
      <>
        <p>Pela LGPD, você pode, a qualquer momento e sem custo:</p>
        <ul>
          <li>confirmar se tratamos os seus dados e ter acesso a eles;</li>
          <li>corrigir dados incompletos, inexatos ou desatualizados;</li>
          <li>pedir a exclusão, o bloqueio ou a anonimização dos dados;</li>
          <li>pedir a portabilidade dos dados para outro fornecedor;</li>
          <li>revogar o consentimento e deixar de receber os nossos contatos;</li>
          <li>saber com quem compartilhamos os seus dados.</li>
        </ul>
        <p>
          Para exercer qualquer um desses direitos, fale com a gente pelos canais abaixo. Você também pode reclamar
          junto à Autoridade Nacional de Proteção de Dados (ANPD).
        </p>
      </>
    ),
  },
  {
    id: "seguranca",
    title: "9. Segurança",
    body: (
      <p>
        O site usa conexão criptografada (HTTPS), e o acesso aos dados dos formulários é restrito à nossa equipe.
        Nenhum sistema é totalmente imune a falhas, mas adotamos medidas técnicas e administrativas razoáveis para
        proteger as suas informações. Se ocorrer um incidente que possa trazer risco a você, avisaremos e
        comunicaremos a ANPD, como manda a lei.
      </p>
    ),
  },
  {
    id: "contato",
    title: "10. Contato",
    body: (
      <p>
        Dúvidas ou pedidos sobre os seus dados: fale com a {SITE_NAME} pelo WhatsApp{" "}
        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
          {SITE_PHONE}
        </a>{" "}
        ou pelo Instagram{" "}
        <a href="https://www.instagram.com/eupedroespindola/" target="_blank" rel="noopener noreferrer">
          @eupedroespindola
        </a>
        . Respondemos em até 15 dias.
      </p>
    ),
  },
  {
    id: "alteracoes",
    title: "11. Alterações nesta política",
    body: (
      <p>
        Podemos atualizar esta política quando o site ou a legislação mudarem. A data da última atualização fica
        sempre no topo desta página.
      </p>
    ),
  },
];

export default function PoliticaDePrivacidadePage() {
  return (
    <main className="pp">
      <header className="pp__header">
        <div className="shell">
          <Link href="/" className="brand-mark" aria-label="Espindola Studio, página inicial">
            <Image src="/svg/logo-dark.svg" alt="Espindola Studio" width={118} height={29} />
          </Link>
        </div>
      </header>

      <article className="shell pp__article">
        <span className="section-kicker">LGPD</span>
        <h1>
          Política de privacidade e <em>uso de dados</em>
        </h1>
        <p className="pp__updated">Última atualização: {UPDATED_AT}</p>
        <p className="pp__lead">
          Esta política explica, de forma simples, quais dados a {SITE_NAME} coleta no site espindolastudio.com.br,
          para que eles servem e como você pode controlá-los.
        </p>

        <nav className="pp__toc" aria-label="Nesta página">
          {sections.map((s) => (
            <a key={s.id} href={`#${s.id}`}>
              {s.title}
            </a>
          ))}
        </nav>

        {sections.map((s) => (
          <section key={s.id} id={s.id} className="pp__section">
            <h2>{s.title}</h2>
            {s.body}
          </section>
        ))}
      </article>

      <footer className="pp__footer">
        <div className="shell">
          <span>© {new Date().getFullYear()} Espindola Studio · Campo Grande, MS</span>
          <Link href="/">Voltar para o site</Link>
        </div>
      </footer>
    </main>
  );
}
