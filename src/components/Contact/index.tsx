import { useEffect, useState } from "react";
import { ArrowUpRight, Check, Copy, Mail, MapPin } from "lucide-react";
import nokia3310Img from "../../assets/Nokia 3310.png";
import { useLanguage } from "../../i18n/useLanguage";
import {
  ContactSection,
  ContactInner,
  SectionTag,
  EditorialComposition,
  MainHeadline,
  EditorialBridge,
  NokiaStage,
  NokiaFrame,
  NokiaImage,
  CalloutHeading,
  ChannelsWrapper,
  ChannelsRow,
  EmailCluster,
  EmailActionLink,
  CopyEmailButton,
  SocialLinksGroup,
  SocialChannelLink,
  ClosingMeta,
} from "./style";

function LinkedInIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

export function Contact() {
  const { t } = useLanguage();
  const c = t.contact;
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2200);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(c.email);
      } else {
        const helper = document.createElement("textarea");
        helper.value = c.email;
        helper.setAttribute("readonly", "");
        helper.style.position = "fixed";
        helper.style.opacity = "0";
        document.body.appendChild(helper);
        helper.select();
        document.execCommand("copy");
        document.body.removeChild(helper);
      }
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <ContactSection id="contato">
      <ContactInner>
        <SectionTag>{c.sectionTag}</SectionTag>

        <EditorialComposition>
          <MainHeadline>{c.headline}</MainHeadline>

          <EditorialBridge>{c.editorialBridge}</EditorialBridge>

          <NokiaStage>
            <NokiaFrame>
              <NokiaImage
                src={nokia3310Img}
                alt={c.nokiaAlt}
                width={538}
                height={1000}
                loading="lazy"
                decoding="async"
              />
            </NokiaFrame>
          </NokiaStage>

          <CalloutHeading>
            <span className="asterisk" aria-hidden="true">
              *
            </span>
            {c.callout}
            <span className="asterisk" aria-hidden="true">
              *
            </span>
          </CalloutHeading>
        </EditorialComposition>

        <ChannelsWrapper>
          <ChannelsRow>
            <EmailCluster>
              <EmailActionLink
                href={`mailto:${c.email}`}
                aria-label={`${c.emailAriaPrefix} ${c.email}`}
              >
                <Mail size={16} aria-hidden="true" />
                <span>{c.email}</span>
              </EmailActionLink>

              <CopyEmailButton
                type="button"
                onClick={handleCopyEmail}
                data-copied={copied}
                aria-label={c.copyEmailAriaLabel}
              >
                {copied ? (
                  <>
                    <Check size={14} aria-hidden="true" />
                    <span>{c.copiedFeedback}</span>
                  </>
                ) : (
                  <>
                    <Copy size={14} aria-hidden="true" />
                    <span>{c.copyButton}</span>
                  </>
                )}
              </CopyEmailButton>
            </EmailCluster>

            <SocialLinksGroup>
              <SocialChannelLink
                href={c.linkedinLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={c.linkedinAriaLabel}
              >
                <LinkedInIcon />
                <span>{c.linkedinLabel}</span>
                <ArrowUpRight className="arrow" size={15} aria-hidden="true" />
              </SocialChannelLink>

              <SocialChannelLink
                href={c.githubLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={c.githubAriaLabel}
              >
                <GitHubIcon />
                <span>{c.githubLabel}</span>
                <ArrowUpRight className="arrow" size={15} aria-hidden="true" />
              </SocialChannelLink>
            </SocialLinksGroup>
          </ChannelsRow>

          <ClosingMeta>
            <p>{c.availabilityNote}</p>
            <span className="location">
              <MapPin size={12} aria-hidden="true" />
              {c.location}
            </span>
          </ClosingMeta>
        </ChannelsWrapper>
      </ContactInner>
    </ContactSection>
  );
}

export default Contact;
