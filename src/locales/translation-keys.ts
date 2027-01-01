import type { ParseKeys } from 'i18next'

// Every value must be a real key in en-US.json, or tsc fails
export const TranslationKeys = {
  AppName: 'app.name',

  LandingTitle: 'landing.title',
  LandingPhotoAlt: 'landing.photoAlt',
  LandingOrigin: 'landing.origin',
  LandingDoctorate: 'landing.doctorate',
  LandingMasters: 'landing.masters',
  LandingLabManager: 'landing.labManager',
  LandingHobbies: 'landing.hobbies',

  ResearchTitle: 'research.title',
  ResearchDescription: 'research.description',

  TeachingTitle: 'teaching.title',
  TeachingPhilosophyTitle: 'teaching.philosophy.title',
  TeachingPhilosophyDescription: 'teaching.philosophy.description',
  TeachingEnthusiasmTitle: 'teaching.philosophy.enthusiasm.title',
  TeachingEnthusiasmDescription: 'teaching.philosophy.enthusiasm.description',
  TeachingEnthusiasmAffirmations: 'teaching.philosophy.enthusiasm.affirmations',
  TeachingEnthusiasmJoy: 'teaching.philosophy.enthusiasm.joy',
  TeachingEnthusiasmGratitude: 'teaching.philosophy.enthusiasm.gratitude',
  TeachingCompassionTitle: 'teaching.philosophy.compassion.title',
  TeachingCompassionDescription: 'teaching.philosophy.compassion.description',
  TeachingCompassionWelcoming: 'teaching.philosophy.compassion.welcoming',
  TeachingCompassionNonJudgmental:
    'teaching.philosophy.compassion.nonJudgmental',
  TeachingCompassionGrowthMindset:
    'teaching.philosophy.compassion.growthMindset',
  TeachingContentKnowledgeTitle: 'teaching.philosophy.contentKnowledge.title',
  TeachingContentKnowledgeDescription:
    'teaching.philosophy.contentKnowledge.description',
  TeachingContentKnowledgeCritique:
    'teaching.philosophy.contentKnowledge.critique',
  TeachingContentKnowledgeTransparency:
    'teaching.philosophy.contentKnowledge.transparency',
  TeachingContentKnowledgeNetwork:
    'teaching.philosophy.contentKnowledge.network',
  TeachingExperienceTitle: 'teaching.experience.title',
  TeachingExperienceDescription: 'teaching.experience.description',
  TeachingExperienceInstructor: 'teaching.experience.instructor',
  TeachingMaterialsTitle: 'teaching.materials.title',
  TeachingEverydayResearchMethodsTitle:
    'teaching.materials.everydayResearchMethods.title',
  TeachingEverydayResearchMethodsDescription:
    'teaching.materials.everydayResearchMethods.description',

  DeiTitle: 'dei.title',
  DeiDescription: 'dei.description',

  CoachingTitle: 'coaching.title',
  CoachingDescription: 'coaching.description',

  BlogTitle: 'blog.title',
  BlogDescription: 'blog.description',

  ContactTitle: 'contact.title',
  ContactNameLabel: 'contact.name.label',
  ContactNameError: 'contact.name.error',
  ContactEmailLabel: 'contact.email.label',
  ContactEmailError: 'contact.email.error',
  ContactSubjectLabel: 'contact.subject.label',
  ContactSubjectPlaceholder: 'contact.subject.placeholder',
  ContactSubjectError: 'contact.subject.error',
  ContactSubjectGeneral: 'contact.subject.options.general',
  ContactSubjectResearch: 'contact.subject.options.research',
  ContactSubjectTeaching: 'contact.subject.options.teaching',
  ContactSubjectDei: 'contact.subject.options.dei',
  ContactSubjectCoaching: 'contact.subject.options.coaching',
  ContactMessageLabel: 'contact.message.label',
  ContactMessageError: 'contact.message.error',
  ContactSubmit: 'contact.submit',
  ContactConfirmationTitle: 'contact.confirmation.title',
  ContactConfirmationDescription: 'contact.confirmation.description',
  ContactConfirmationReset: 'contact.confirmation.reset',

  FormGenericError: 'form.genericError',

  ErrorTitle: 'error.title',
  ErrorDescription: 'error.description',
  ErrorReload: 'error.reload',

  NotFoundTitle: 'notFound.title',
  NotFoundDescription: 'notFound.description',
  NotFoundHomeLink: 'notFound.homeLink',

  LanguageSwitcherLabel: 'languageSwitcher.label',
  LanguageSwitcherEnUS: 'languageSwitcher.en-US',
  LanguageSwitcherEnGB: 'languageSwitcher.en-GB',

  ThemeSwitcherLabel: 'themeSwitcher.label',
  ThemeSwitcherMidwestPrincess: 'themeSwitcher.midwestPrincess',
  ThemeSwitcherPinkPonyClub: 'themeSwitcher.pinkPonyClub',
  ThemeSwitcherHotToGo: 'themeSwitcher.hotToGo',
  ThemeSwitcherRedWineSupernova: 'themeSwitcher.redWineSupernova',
  ThemeSwitcherGoodLuckBabe: 'themeSwitcher.goodLuckBabe',
  ThemeSwitcherValentino: 'themeSwitcher.valentino',

  SpinnerLabel: 'spinner.label',

  NavbarAriaLabel: 'navbar.ariaLabel',
  NavbarOpenMenu: 'navbar.openMenu',
  NavbarCloseMenu: 'navbar.closeMenu',
  NavbarResearch: 'navbar.research',
  NavbarTeaching: 'navbar.teaching',
  NavbarDei: 'navbar.dei',
  NavbarCoaching: 'navbar.coaching',
  NavbarBlog: 'navbar.blog',
  NavbarContact: 'navbar.contact',

  FooterDesigner: 'footer.designer',
  FooterCopyright: 'footer.copyright',
  FooterSocialLinksAriaLabel: 'footer.socialLinks.ariaLabel',
  FooterSocialLinksEmail: 'footer.socialLinks.email',
  FooterSocialLinksBluesky: 'footer.socialLinks.bluesky',
  FooterSocialLinksLinkedIn: 'footer.socialLinks.linkedIn',
  FooterSocialLinksGoogleScholar: 'footer.socialLinks.googleScholar',
  FooterSocialLinksSussex: 'footer.socialLinks.sussex',
  FooterSocialLinksOrcid: 'footer.socialLinks.orcid',
  FooterSocialLinksOsf: 'footer.socialLinks.osf',
  FooterSocialLinksWebOfScience: 'footer.socialLinks.webOfScience',
  FooterSocialLinksResearchGate: 'footer.socialLinks.researchGate',
} as const satisfies Record<string, ParseKeys>
