import Footer from "./Footer.jsx";
import { useLanguage } from "./i18n.jsx";
import { formatUpdated } from "./lastUpdated.js";

export default function Terms() {
  const { locale } = useLanguage();
  const isFr = locale === "fr";

  return (
    <>
      <div className="legal-page">
        <a href="/" className="legal-back">
          <img src="/logo.png" alt="Samara" width="22" height="22" />
          <span>Samara</span>
        </a>

        <article className="legal-article">
          <h1>
            {isFr
              ? "Conditions Generales d'Utilisation (CGU)"
              : "Terms of Use"}
          </h1>
          <p className="legal-updated">
            {isFr ? "Derniere mise a jour : " : "Last updated: "}
            {formatUpdated(__TERMS_UPDATED__, isFr)}
          </p>

          {isFr ? <ContentFr /> : <ContentEn />}
        </article>
      </div>

      <Footer />
    </>
  );
}

function ContentFr() {
  return (
    <>
      <p>
        Les presentes Conditions Generales d'Utilisation (&laquo; CGU &raquo;)
        regissent l'utilisation de l'application Samara Stories
        (&laquo; l'Application &raquo;). En telechargeant, installant ou
        utilisant l'Application, vous acceptez d'etre lie par les presentes CGU.
        Si vous n'acceptez pas ces conditions, veuillez ne pas utiliser
        l'Application.
      </p>

      <h2>1. Description du service</h2>
      <p>
        Samara Stories est une application d'apprentissage de la langue arabe
        par la lecture d'histoires et de contes. Elle propose des exercices de
        vocabulaire, des flashcards et un systeme de repetition espacee.
      </p>

      <h2>2. Licence d'utilisation</h2>
      <p>
        Nous vous accordons une licence personnelle, non exclusive, non
        transferable, revocable et limitee pour utiliser l'Application sur vos
        appareils personnels, conformement aux presentes CGU et au contrat de
        licence utilisateur final standard d'Apple (Apple Standard EULA) pour
        les applications acquises via l'App Store.
      </p>
      <p>Vous vous engagez a ne pas :</p>
      <ul>
        <li>Copier, modifier, distribuer ou creer des &oelig;uvres derivees de l'Application.</li>
        <li>Decompiler, desassembler ou proceder a l'ingenierie inverse de l'Application.</li>
        <li>Utiliser l'Application a des fins illegales ou non autorisees.</li>
        <li>Contourner les mesures techniques de protection ou les restrictions d'acces.</li>
      </ul>

      <h2>3. Donnees personnelles</h2>
      <p>
        Vos donnees sont traitees conformement a notre{" "}
        <a href="/privacy">Politique de confidentialite</a>. Vous pouvez
        supprimer vos donnees a tout moment depuis l'Application (Profil
        &rarr; Supprimer mes donnees) ou en suivant{" "}
        <a href="/support#delete-data">ces instructions</a>.
      </p>

      <h2>4. Abonnements et paiements</h2>
      <p>
        L'Application propose un acces gratuit limite et un abonnement premium
        (&laquo; Samara Premium &raquo;) en deux formules :
      </p>
      <ul>
        <li><strong>Mensuel</strong> &mdash; abonnement auto-renouvelable facture chaque mois.</li>
        <li><strong>Annuel</strong> &mdash; abonnement auto-renouvelable facture chaque annee.</li>
      </ul>

      <h3>4.1 Prix et paiement</h3>
      <p>
        Le prix exact est affiche dans l'Application selon votre region et votre
        devise. Le paiement est preleve sur votre compte Apple ID a la
        confirmation de l'achat.
      </p>

      <h3>4.2 Renouvellement automatique</h3>
      <p>
        Votre abonnement se renouvelle automatiquement, sauf si le
        renouvellement automatique est desactive au moins 24 heures avant la fin
        de la periode en cours. Votre compte sera debite du montant du
        renouvellement dans les 24 heures precedant la fin de la periode en
        cours. Vous pouvez gerer vos abonnements dans Reglages &rarr; Apple ID
        &rarr; Abonnements.
      </p>

      <h3>4.3 Annulation</h3>
      <p>
        Vous pouvez annuler a tout moment via les reglages de votre compte Apple
        ID. L'annulation prend effet a la fin de la periode en cours. Aucun
        remboursement partiel n'est accorde pour la portion non utilisee, sauf
        obligation legale.
      </p>

      <h3>4.4 Essai gratuit</h3>
      <p>
        Les offres d'essai gratuit (le cas echeant) se convertissent
        automatiquement en abonnement payant a la fin de la periode d'essai,
        sauf annulation prealable. Toute portion non utilisee de la periode
        d'essai est perdue lors de la souscription a un abonnement.
      </p>

      <h3>4.5 Remboursements</h3>
      <p>
        Les demandes de remboursement sont traitees par Apple conformement a ses
        politiques. En soumettant une demande, vous acceptez que nous puissions
        partager des informations limitees sur votre achat avec Apple pour
        faciliter l'examen.
      </p>

      <h3>4.6 Modifications de prix</h3>
      <p>
        Les prix peuvent etre modifies. Vous serez informe a l'avance
        conformement aux politiques d'Apple.
      </p>

      <h2>5. Propriete intellectuelle</h2>
      <p>
        L'ensemble du contenu de l'Application (textes, illustrations, sons,
        design, code) est la propriete de Samara Stories ou de ses concedants de
        licence. Toute reproduction ou utilisation non autorisee est interdite.
      </p>

      <h2>6. Limitation de responsabilite</h2>
      <p>
        L'Application est fournie &laquo; en l'etat &raquo;. Nous ne garantissons
        pas qu'elle sera exempte d'erreurs ou d'interruptions. Dans les limites
        autorisees par la loi, nous declinons toute responsabilite pour les
        dommages indirects ou consecutifs lies a son utilisation.
      </p>

      <h2>7. Resiliation</h2>
      <p>
        Nous pouvons suspendre ou revoquer votre acces en cas de violation des
        presentes CGU. Vous pouvez cesser d'utiliser l'Application a tout moment
        en la desinstallant.
      </p>

      <h2>8. Droit applicable</h2>
      <p>
        Les presentes CGU sont regies par le droit francais. Tout litige releve
        des tribunaux francais, sans prejudice des dispositions legales
        protegeant les consommateurs.
      </p>

      <h2>9. Modifications des CGU</h2>
      <p>
        Nous pouvons modifier les presentes CGU. En cas de modification
        substantielle, nous vous en informerons via l'Application. La
        poursuite de l'utilisation vaut acceptation des CGU modifiees.
      </p>

      <h2>10. Contact</h2>
      <p>
        <a href="mailto:contact@samara-stories.app">contact@samara-stories.app</a>
      </p>
    </>
  );
}

function ContentEn() {
  return (
    <>
      <p>
        These Terms of Use ("Terms") govern your use of the Samara Stories app
        ("the App"). By downloading, installing, or using the App, you agree to
        be bound by these Terms. If you do not accept them, please do not use
        the App.
      </p>

      <h2>1. Description of Service</h2>
      <p>
        Samara Stories is an Arabic language learning app through stories and
        tales. It offers vocabulary exercises, flashcards, and a spaced
        repetition system.
      </p>

      <h2>2. License</h2>
      <p>
        We grant you a personal, non-exclusive, non-transferable, revocable, and
        limited license to use the App on your personal devices, subject to
        these Terms and Apple's Standard Licensed Application End User License
        Agreement (EULA) for apps acquired through the App Store.
      </p>
      <p>You agree not to:</p>
      <ul>
        <li>Copy, modify, distribute, or create derivative works from the App.</li>
        <li>Decompile, disassemble, or reverse-engineer the App.</li>
        <li>Use the App for illegal or unauthorized purposes.</li>
        <li>Circumvent technical protection measures or access restrictions.</li>
      </ul>

      <h2>3. Personal Data</h2>
      <p>
        Your data is processed in accordance with our{" "}
        <a href="/privacy">Privacy Policy</a>. You can delete your data at any
        time from the App (Profile &rarr; Delete my data) or by following{" "}
        <a href="/support#delete-data">these instructions</a>.
      </p>

      <h2>4. Subscriptions and Payments</h2>
      <p>
        The App offers limited free access and a premium subscription ("Samara
        Premium") in two plans:
      </p>
      <ul>
        <li><strong>Monthly</strong> &mdash; auto-renewing subscription billed every month.</li>
        <li><strong>Annual</strong> &mdash; auto-renewing subscription billed every year.</li>
      </ul>

      <h3>4.1 Pricing and Payment</h3>
      <p>
        The exact price is displayed in the App based on your region and
        currency. Payment is charged to your Apple ID account at confirmation of
        purchase.
      </p>

      <h3>4.2 Auto-Renewal</h3>
      <p>
        Your subscription automatically renews unless auto-renewal is turned off
        at least 24 hours before the end of the current period. Your account
        will be charged for renewal within 24 hours prior to the end of the
        current period. You can manage subscriptions in Settings &rarr; Apple ID
        &rarr; Subscriptions.
      </p>

      <h3>4.3 Cancellation</h3>
      <p>
        You may cancel at any time via your Apple ID account settings.
        Cancellation takes effect at the end of the current period. No partial
        refund is granted for any unused portion, except as required by law.
      </p>

      <h3>4.4 Free Trial</h3>
      <p>
        Free trial offers (if any) automatically convert to a paid subscription
        at the end of the trial unless cancelled before expiry. Any unused
        portion of a free trial is forfeited when you purchase a subscription.
      </p>

      <h3>4.5 Refunds</h3>
      <p>
        Refund requests are handled by Apple in accordance with its policies.
        When you submit a request, you agree that we may share limited
        information about your purchase with Apple to help review it.
      </p>

      <h3>4.6 Price Changes</h3>
      <p>
        Prices may change. You will be notified in advance in accordance with
        Apple's policies.
      </p>

      <h2>5. Intellectual Property</h2>
      <p>
        All content in the App (text, illustrations, audio, design, code) is the
        property of Samara Stories or its licensors. Any unauthorized
        reproduction or use is prohibited.
      </p>

      <h2>6. Limitation of Liability</h2>
      <p>
        The App is provided "as is." We do not guarantee it will be error-free
        or uninterrupted. To the fullest extent permitted by law, we disclaim
        liability for indirect or consequential damages arising from its use.
      </p>

      <h2>7. Termination</h2>
      <p>
        We may suspend or revoke your access if you violate these Terms. You may
        stop using the App at any time by uninstalling it.
      </p>

      <h2>8. Governing Law</h2>
      <p>
        These Terms are governed by French law. Disputes fall under the
        jurisdiction of French courts, without prejudice to mandatory consumer
        protection laws.
      </p>

      <h2>9. Changes to These Terms</h2>
      <p>
        We may update these Terms. In case of substantial changes, we will
        notify you via the App. Continued use constitutes acceptance of the
        updated Terms.
      </p>

      <h2>10. Contact</h2>
      <p>
        <a href="mailto:contact@samara-stories.app">contact@samara-stories.app</a>
      </p>
    </>
  );
}
