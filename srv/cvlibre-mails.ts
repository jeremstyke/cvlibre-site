// CVLibre : e-mails aux gens qui ont accepté de les recevoir (case à cocher à la connexion, site et appli iPhone).
// action "optin" (connecté) : enregistre le choix ; au premier oui, envoie tout de suite l'e-mail de bienvenue (conseils CV).
//   16 déc 2026 : la bienvenue part avec Trustpilot en copie cachée (invitation à donner un avis, envoyée par Trustpilot 3 jours après).
// action "etat" (connecté) : renvoie le choix actuel.
// action "cron" : 16 déc 2026, CVLibre redevenu entièrement gratuit, plus d'e-mail CVLibre+ (ne fait plus rien).
// 17 déc 2026 (Jeremy) : newsletter sans compte. action "inscrire" (e-mail, métier, ville) : e-mail de confirmation (double opt-in),
//   GET ?c=<jeton> confirme et envoie la bienvenue. Table cv_nl.
// 17 déc 2026 (Jeremy, 23h18) : au plus 2 e-mails par mois.
// 18 déc 2026 (Jeremy) : version anglaise (cvlibre.com/en/). Le site envoie lang "en" : e-mails et pages en anglais, colonne lang dans cv_nl et cv_mails.
// GET ?d=<jeton> : désinscription en un clic (comptes et newsletter).
import { createClient } from "jsr:@supabase/supabase-js@2";

const cors = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "content-type, authorization, apikey, x-client-info", "Access-Control-Allow-Methods": "GET, POST, OPTIONS" };
const rep = (o: unknown, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { ...cors, "Content-Type": "application/json" } });
const FN = "https://zltqrnflowxkycrjmhbx.supabase.co/functions/v1/cvlibre-mails";
const TP = "cvlibre.com+29d72629c0@invite.trustpilot.com";
const EMAIL = /^[^\s@]{1,64}@[^\s@]{1,190}\.[a-z]{2,24}$/i;
type L = "fr" | "en";
const lg = (x: unknown): L => (x === "en" ? "en" : "fr");

function cadre(titre: string, corps: string, bouton: [string, string], token: string, pourquoi: string, lang: L) {
  const pied = lang === "en"
    ? `You are receiving this email because ${pourquoi}. <a href="${FN}?d=${token}" style="color:#718096">Unsubscribe in one click</a>.<br>CVLibre, free resume builder, cvlibre.com/en/`
    : `Vous recevez cet e-mail car ${pourquoi}. <a href="${FN}?d=${token}" style="color:#718096">Se désinscrire en un clic</a>.<br>CVLibre, créer son CV gratuitement, cvlibre.com`;
  return `<!doctype html><html lang="${lang}"><body style="margin:0;background:#f3f5f8;font-family:-apple-system,Segoe UI,Roboto,Arial,sans-serif;color:#14213d">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f3f5f8;padding:32px 12px"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;background:#ffffff;border-radius:18px;overflow:hidden">
<tr><td style="background:#1f4fd8;padding:22px 28px;color:#fff;font-size:22px;font-weight:800">CV<span style="color:#9cc3ff">Libre</span></td></tr>
<tr><td style="padding:28px;font-size:15px;line-height:1.6;color:#2d3748">
<p style="margin:0 0 14px;font-size:20px;font-weight:800;color:#14213d">${titre}</p>
${corps}
<p style="margin:26px 0 6px;text-align:center"><a href="${bouton[1]}" style="display:inline-block;background:#1f4fd8;color:#fff;text-decoration:none;font-weight:700;padding:14px 26px;border-radius:12px">${bouton[0]}</a></p>
</td></tr>
<tr><td style="padding:16px 28px;border-top:1px solid #edf0f5;font-size:12px;line-height:1.5;color:#a0aec0">${pied}</td></tr>
</table></td></tr></table></body></html>`;
}

function bienvenue(token: string, nl = false, lang: L = "fr") {
  if (lang === "en") {
    const corps = `<p style="margin:0 0 14px">Thanks for using CVLibre. Here are 3 simple tips that really make a difference with hiring managers:</p>
<p style="margin:0 0 10px"><b>1. One resume per job.</b> Use the words from the job posting (job title, tools, skills) in your title and your experience. Recruiters and applicant tracking systems look for them.</p>
<p style="margin:0 0 10px"><b>2. Results, not tasks.</b> "Served 120 customers a day" says more than "customer service". One number per job is enough.</p>
<p style="margin:0 0 10px"><b>3. One clean page.</b> Keep the 3 or 4 jobs that matter most for the role, and read it out loud before you send it.</p>
<p style="margin:14px 0 0">And so you never miss a reply: log your applications in the CVLibre tracker, it tells you when to follow up.</p>
<p style="margin:14px 0 0;font-size:13px;color:#718096">In a few days, Trustpilot may invite you to review CVLibre. It is never required, but it helps us a lot.</p>`;
    return { subject: "Welcome to CVLibre: 3 tips for your resume", html: cadre("Welcome to CVLibre", corps, nl ? ["Build or edit my resume", "https://cvlibre.com/en/resume-builder/"] : ["Open my resume", "https://cvlibre.com/en/my-account/"], token, nl ? "you signed up for the CVLibre newsletter" : "you agreed to receive CVLibre tips when you signed in", "en"),
      text: `Welcome to CVLibre\n\n1. One resume per job: use the words from the job posting.\n2. Results, not tasks: one number per job.\n3. One clean page.\n\nBuild or edit my resume: https://cvlibre.com/en/resume-builder/\nApplication tracker: https://cvlibre.com/en/application-tracker/\n\nUnsubscribe: ${FN}?d=${token}`, bcc: true };
  }
  const corps = `<p style="margin:0 0 14px">Merci d'utiliser CVLibre. Voici 3 conseils simples qui font vraiment la différence auprès des recruteurs :</p>
<p style="margin:0 0 10px"><b>1. Un CV par offre.</b> Reprenez les mots de l'annonce (métier, outils, qualités) dans votre titre et vos expériences. Les recruteurs et les logiciels de tri les cherchent.</p>
<p style="margin:0 0 10px"><b>2. Des résultats, pas des tâches.</b> « 120 clients servis par jour » parle plus que « accueil de la clientèle ». Un chiffre par expérience suffit.</p>
<p style="margin:0 0 10px"><b>3. Une page, bien aérée.</b> Gardez les 3 ou 4 expériences les plus utiles pour le poste visé, et relisez-vous à voix haute.</p>
<p style="margin:14px 0 0">Et pour ne laisser filer aucune réponse : notez vos candidatures dans le suivi CVLibre, il vous dit quand relancer.</p>
<p style="margin:14px 0 0;font-size:13px;color:#718096">Dans quelques jours, Trustpilot vous proposera de donner votre avis sur CVLibre. Rien d'obligatoire, mais ça nous aide beaucoup.</p>`;
  return { subject: "Bienvenue sur CVLibre : 3 conseils pour votre CV", html: cadre("Bienvenue sur CVLibre", corps, nl ? ["Créer ou modifier mon CV", "https://cvlibre.com/creer-un-cv/"] : ["Ouvrir mon CV", "https://cvlibre.com/mon-espace/"], token, nl ? "vous vous êtes inscrit à la lettre de CVLibre" : "vous avez accepté les conseils de CVLibre lors de votre connexion", "fr"),
    text: `Bienvenue sur CVLibre\n\n1. Un CV par offre : reprenez les mots de l'annonce.\n2. Des résultats, pas des tâches : un chiffre par expérience.\n3. Une page, bien aérée.\n\nCréer ou modifier mon CV : https://cvlibre.com/creer-un-cv/\nSuivi de candidatures : https://cvlibre.com/candidatures/\n\nSe désinscrire : ${FN}?d=${token}`, bcc: true };
}

function confirmation(token: string, lang: L = "fr") {
  if (lang === "en") {
    const corps = `<p style="margin:0 0 14px">You asked to receive the CVLibre newsletter: tips for your resume and job search, and job openings, at most twice a month.</p><p style="margin:0">Click the button to confirm. If you did not ask for this, just ignore this email.</p>`;
    return { subject: "Confirm your CVLibre newsletter signup", html: cadre("One last step", corps, ["Confirm my signup", `${FN}?c=${token}`], token, "this address was entered on cvlibre.com", "en"),
      text: `Confirm your signup to the CVLibre newsletter: ${FN}?c=${token}\n\nIf you did not ask for this, ignore this email.` };
  }
  const corps = `<p style="margin:0 0 14px">Vous avez demandé à recevoir la lettre de CVLibre : des conseils pour votre CV et vos candidatures, et des offres d'emploi, au plus deux fois par mois.</p><p style="margin:0">Cliquez sur le bouton pour confirmer. Si vous n'avez rien demandé, ignorez cet e-mail.</p>`;
  return { subject: "Confirmez votre inscription à CVLibre", html: cadre("Une dernière étape", corps, ["Confirmer mon inscription", `${FN}?c=${token}`], token, "cette adresse a été saisie sur cvlibre.com", "fr"),
    text: `Confirmez votre inscription à la lettre de CVLibre : ${FN}?c=${token}\n\nSi vous n'avez rien demandé, ignorez cet e-mail.` };
}

function page(t: string, lang: L = "fr") {
  const back = lang === "en" ? `<a href="https://cvlibre.com/en/" style="color:#1f4fd8">Back to cvlibre.com</a>` : `<a href="https://cvlibre.com/" style="color:#1f4fd8">Retour sur cvlibre.com</a>`;
  return new Response(`<!doctype html><html lang="${lang}"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>CVLibre</title><body style="font-family:-apple-system,Segoe UI,Roboto,Arial,sans-serif;background:#f3f5f8;color:#14213d;display:flex;min-height:90vh;align-items:center;justify-content:center;padding:20px"><div style="background:#fff;border-radius:18px;padding:28px;max-width:420px;text-align:center"><p style="font-size:20px;font-weight:800;margin:0 0 10px">${t}</p><p style="margin:0">${back}</p></div></body></html>`, { headers: { "Content-Type": "text/html; charset=utf-8" } });
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
  const url = new URL(req.url);
  const { data: cfg } = await sb.from("tm_cfg").select("k,v").in("k", ["resend_cvlibre", "cvmails_cron"]);
  const c: Record<string, string> = Object.fromEntries((cfg || []).map((x: any) => [x.k, x.v]));
  async function envoyer(to: string, m: { subject: string; html: string; text: string; bcc?: boolean }, token: string) {
    const { data: d } = await sb.from("cv_desinscrits").select("email").eq("email", to.toLowerCase()).maybeSingle();
    if (d) return false;
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST", headers: { Authorization: "Bearer " + c.resend_cvlibre, "Content-Type": "application/json" },
      body: JSON.stringify({ from: "CVLibre <noreply@cvlibre.com>", reply_to: "contact@cvlibre.com", to: [to], ...(m.bcc ? { bcc: [TP] } : {}), subject: m.subject, html: m.html, text: m.text,
        headers: { "List-Unsubscribe": `<${FN}?d=${token}>` } }),
    });
    return r.ok;
  }

  if (req.method === "GET") {
    const d = url.searchParams.get("d") || "", cf = url.searchParams.get("c") || "";
    if (/^[0-9a-f-]{36}$/i.test(cf)) {
      const { data: l } = await sb.from("cv_nl").select("email,confirme,token,lang").eq("token", cf).maybeSingle();
      if (!l) return page("Ce lien n'est plus valable.");
      const la = lg(l.lang);
      if (!l.confirme) {
        await sb.from("cv_nl").update({ confirme: true, confirme_at: new Date().toISOString(), actif: true }).eq("token", cf);
        await envoyer(l.email, bienvenue(l.token, true, la), l.token);
      }
      return la === "en" ? page("You're confirmed, thank you! You will get our tips and job openings, at most twice a month.", "en")
        : page("C'est confirmé, merci ! Vous recevrez nos conseils et des offres d'emploi, au plus deux fois par mois.");
    }
    let la: L = "fr";
    if (/^[0-9a-f-]{36}$/i.test(d)) {
      const { data: m1 } = await sb.from("cv_mails").update({ optin: false }).eq("token", d).select("lang");
      const { data: n1 } = await sb.from("cv_nl").update({ actif: false }).eq("token", d).select("lang");
      la = lg((m1 && m1[0]?.lang) || (n1 && n1[0]?.lang));
    }
    return la === "en" ? page("You are unsubscribed. You will not receive any more emails from CVLibre.", "en") : page("Vous êtes désinscrit. Vous ne recevrez plus d'e-mails de CVLibre.");
  }
  let b: any = {};
  try { b = await req.json(); } catch { /* vide */ }

  if (b.action === "cron") {
    if (!c.cvmails_cron || b.key !== c.cvmails_cron) return rep({ ok: false }, 403);
    return rep({ ok: true, envoyes: 0 });
  }

  if (b.action === "inscrire") {
    const email = String(b.email || "").toLowerCase().trim();
    if (!EMAIL.test(email)) return rep({ ok: false, raison: "email" }, 400);
    const lang = lg(b.lang);
    const metier = String(b.metier || "").trim().slice(0, 60), ville = String(b.ville || "").trim().slice(0, 60), source = String(b.source || "site").slice(0, 20);
    const { data: l } = await sb.from("cv_nl").select("confirme,actif,token,demande_at").eq("email", email).maybeSingle();
    if (l?.confirme && l.actif) { if (metier || ville) await sb.from("cv_nl").update({ ...(metier ? { metier } : {}), ...(ville ? { ville } : {}) }).eq("email", email); return rep({ ok: true, deja: true }); }
    if (l && Date.now() - new Date(l.demande_at).getTime() < 10 * 60000) return rep({ ok: true });
    const { count } = await sb.from("cv_nl").select("email", { count: "exact", head: true }).gte("demande_at", new Date(Date.now() - 86400000).toISOString());
    if ((count || 0) > 60) return rep({ ok: false, raison: "rate" }, 429);
    const { data: r } = await sb.from("cv_nl").upsert({ email, metier: metier || null, ville: ville || null, source, lang, demande_at: new Date().toISOString(), ...(l ? { confirme: false, actif: true } : {}) }).select("token").single();
    if (!r) return rep({ ok: false }, 500);
    const ok = await envoyer(email, confirmation(r.token, lang), r.token);
    return ok ? rep({ ok: true }) : rep({ ok: false, raison: "envoi" }, 502);
  }

  const jwt = (req.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
  const { data: u } = await sb.auth.getUser(jwt);
  const user = u?.user;
  if (!user?.email) return rep({ ok: false, raison: "connexion" }, 401);
  const { data: ligne } = await sb.from("cv_mails").select("optin,token,bienvenue_at").eq("user_id", user.id).maybeSingle();
  if (b.action === "etat") return rep({ ok: true, optin: !!ligne?.optin });
  if (b.action === "optin") {
    const oui = !!b.optin, lang = lg(b.lang || (user.user_metadata || {}).lang);
    const { data: r } = await sb.from("cv_mails").upsert({ user_id: user.id, email: user.email, optin: oui, ...(oui && !ligne ? { optin_at: new Date().toISOString(), source: String(b.source || "").slice(0, 20), lang } : {}) }).select("token,bienvenue_at,lang").single();
    if (oui && r && !r.bienvenue_at && (await envoyer(user.email, bienvenue(r.token, false, lg(r.lang)), r.token))) await sb.from("cv_mails").update({ bienvenue_at: new Date().toISOString() }).eq("user_id", user.id);
    return rep({ ok: true, optin: oui });
  }
  return rep({ ok: false }, 400);
});
