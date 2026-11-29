import type { TreatmentCatalog } from "@/lib/services/treatment-catalog";

const en = {
  common: {
    bookNow: "Book Now",
    doctorName: "Dr. Pari Ghadamgahi",
    viewSite: "View Site",
    logout: "Log Out",
    login: "Log In",
    loading: "Loading...",
    submit: "Submit",
    submitting: "Submitting...",
    delete: "Delete",
    cancel: "Cancel",
    confirm: "Confirm",
    complete: "Complete",
    back: "Back",
    send: "Send",
    sending: "Sending...",
    required: "*",
    optional: "(Optional)",
  },
  nav: {
    home: "Home",
    about: "About Me",
    services: "Services",
    blog: "Blog",
    forum: "Forum",
    bookSession: "Book a Session",
    contact: "Contact Us",
    search: "Search",
    toggleMenu: "Toggle menu",
  },
  floating: {
    telegram: "Chat on Telegram",
    whatsapp: "Chat on WhatsApp",
    phone: "Call Us",
    backToTop: "Back to top",
  },
  footer: {
    tagline:
      "Expert, compassionate care in radiation therapy and oncology, focused on precise, humane treatment for people with cancer. Your health and peace of mind are my priority.",
    quickLinks: "Quick Links",
    aboutUs: "About Us",
    ourServices: "Our Services",
    communityForum: "Community Forum",
    bookSession: "Book an Appointment",
    contact: "Contact",
    officeHours: "Office Hours",
    tehranTime: "Tehran time",
    mondayFriday: "Saturday, Sunday, Tuesday",
    saturday: "Saturday",
    sunday: "Sunday",
    closed: "Closed",
    rightsReserved: "All rights reserved.",
    designerBy: "Design by",
    addressLine1: "Day Medical Tower",
    addressLine2: "Valiasr Street, Floor 10, Unit C",
    addressLine3: "Tehran, Iran",
    privacy: "Privacy Policy",
    terms: "Terms of Use",
    backToTop: "Back to top",
    getDirections: "Get directions",
  },
  home: {
    heroTitle1: "Dr. Pari Ghadamgahi,",
    heroTitle2:
      "On the path through cancer treatment, every patient deserves a precise, personalized treatment plan.",
    heroSubtitle:
      "Specialized care for the diagnosis, evaluation and treatment of a wide range of cancers, using modern radiotherapy, radiosurgery and drug therapies. Drawing on up-to-date medical knowledge, advanced technology and a patient-centered approach, we work to design the most suitable treatment path for each patient.",
    bookConsultation: "Book a Consultation",
    exploreServices: "Explore Services",
    heroSlide2: {
      badge: "Clinical Expertise",
      title1: "Radiotherapy,",
      title2: "with precision and expertise",
      subtitle:
        "Clinical practice in cancer diagnosis and treatment, with a focus on advanced radiotherapy, treatment design and planning, contouring, and delivering precise treatment approaches tailored to each patient's individual needs.",
      ctaPrimary: "About Me",
      ctaSecondary: "Contact",
    },
    expertise: {
      badge: "Areas of Expertise",
      title: "A focus on neuro-oncology and radiotherapy",
      subtitle:
        "The clinical focus and experience described here are based on Dr. Ghadamgahi's academic CV, with an emphasis on CNS tumors, advanced radiotherapy techniques and treatment planning.",
      items: [
        {
          code: "CNS",
          icon: "🧠",
          title: "Brain & Central Nervous System",
          desc: "Primary clinical focus: neuro-oncology and tumors of the central nervous system.",
        },
        {
          code: "H&N",
          icon: "🩺",
          title: "Head & Neck",
          desc: "Head and neck squamous cell carcinoma is the subject of the specialty thesis and a published clinical trial.",
        },
      ],
    },
    featuresTitle: "Why Dr. Ghadamgahi?",
    feature1Title: "By your side from consultation to follow-up",
    feature1Desc:
      "Clinical practice at Omid Cancer Center in Ahvaz, with a focus on neuro-oncology and central nervous system tumors.",
    feature2Title: "Technology in service of your peace of mind",
    feature2Desc:
      "Experience in IMRT, VMAT, SBRT, FSRT, SRS, contouring and treatment plan design.",
    feature3Title: "Patient-Centered Care",
    feature3Desc:
      "Training sessions on contouring and treatment planning in neuro-oncology, held at Omid Cancer Center.",
    ctaTitle: "Have Questions About Treatment?",
    ctaSubtitle:
      "Talk directly with Dr. Pari Ghadamgahi — join our community forum to ask questions, share your experiences, and get support from specialists and other patients.",
    visitForum: "Visit the Forum",
    contactUs: "Contact Us",
    faqTitle: "Frequently Asked Questions",
    faqSubtitle: "Answers to common patient questions about radiotherapy",
    latestPostsTitle: "Latest Posts",
    viewAll: "View All",
    modalities: [
      "MRI",
      "CT Scan",
      "IMRT",
      "LINAC",
      "SBRT",
      "IGRT",
      "Mammography",
      "PET-CT",
      "3.0T MRI",
    ],
    faq: [
      {
        question: "What is radiotherapy?",
        answer:
          "Radiotherapy is a cancer treatment that uses high-energy radiation to shrink tumors and destroy cancer cells. It is one of the most effective and widely used cancer treatments.",
      },
      {
        question: "Is radiotherapy safe?",
        answer:
          "Yes. Modern radiotherapy is highly precise: it targets only the tumor and keeps damage to the surrounding healthy tissue to a minimum. Every treatment is planned and supervised by experienced radiation oncologists.",
      },
      {
        question: "How long does each treatment session take?",
        answer:
          "A radiotherapy session typically takes 15 to 30 minutes. The radiation itself lasts only a few minutes; the rest of the time is spent positioning you and confirming alignment with imaging.",
      },
      {
        question: "How do I book an appointment?",
        answer:
          "You can book through our online booking page or by phone. Most consultation appointments are confirmed in under two minutes.",
      },
    ],
  },
  about: {
    title: "About Dr. Pari Ghadamgahi",
    subtitle:
      "Radiation oncology specialist — committed to precise, transparent and compassionate treatment, with a focus on neuro-oncology and tumors of the central nervous system.",
    missionTitle: "My Approach",
    missionText1:
      "My mission is to provide the highest quality radiotherapy in a compassionate, supportive setting. I believe every patient deserves personalized care, clear communication and access to the most advanced treatment options.",
    missionText2:
      "Each patient's treatment plan is designed around the tumor type and stage and their overall health, and the best approach is chosen in close consultation with the patient and the medical teams involved. My clinical focus is neuro-oncology and CNS tumors.",
    valuesTitle: "My Values",
    values: [
      "Compassion in every interaction",
      "Excellence in clinical care",
      "Innovation through technology",
      "Respect for every patient's journey",
      "Transparency in communication",
      "Continuous learning and improvement",
    ],
    teamTitle: "My Care Team",
    teamSubtitle:
      "Dr. Ghadamgahi works alongside medical physicists, radiation therapists and experienced clinical staff.",
    teamMember1Name: "Medical Physicist",
    teamMember1Role: "Treatment Planning & Quality Assurance",
    teamMember1Bio:
      "8+ years of experience in radiotherapy, with a focus on breast and lung cancer treatment.",
    teamMember2Name: "Radiation Therapist",
    teamMember2Role: "Treatment Delivery",
    teamMember2Bio:
      "Delivers treatment sessions with precision on advanced equipment, under specialist supervision.",
    teamMember3Name: "Support Staff",
    teamMember3Role: "Patient Care",
    teamMember3Bio:
      "Supports patients throughout the course of treatment and follow-up.",
    ctaTitle: "Ready to Begin Your Treatment Journey?",
    ctaSubtitle:
      "Book a consultation with Dr. Pari Ghadamgahi to discuss your treatment options and create a plan that's right for you.",
    bookConsultation: "Book a Consultation",
    missionBadge: "My Approach",
    teamBadge: "Care Team",
    breadcrumbHome: "Home",
    breadcrumbCurrent: "About Me",
    statsTitle: "Dr. Pari Ghadamgahi at a Glance",
    stat1Value: 8,
    stat1Suffix: "+",
    stat1Label: "Years of Specialist Experience",
    stat2Value: 2500,
    stat2Suffix: "+",
    stat2Label: "Patients Cared For",
    stat3Value: 98,
    stat3Suffix: "%",
    stat3Label: "Patient Satisfaction",
    stat4Value: 6,
    stat4Suffix: "",
    stat4Label: "Advanced Treatment Technologies",
    techTitle: "Treatment Technologies & Skills",
    techItems: [
      "Intensity-Modulated Radiation Therapy (IMRT)",
      "Volumetric Modulated Arc Therapy (VMAT)",
      "Stereotactic Body Radiation Therapy (SBRT)",
      "Stereotactic Radiosurgery (SRS) & FSRT",
      "Contouring & Treatment Plan Design",
      "Image-Guided Radiation Therapy (IGRT)",
    ],
    timelineTitle: "My Professional Journey",
    timelineSubtitle:
      "From medical school to specialized practice in neuro-oncology — an ongoing commitment to better care.",
    milestone1Year: "2011",
    milestone1Title: "Doctor of Medicine (MD)",
    milestone1Desc: "Graduated from Tehran University of Medical Sciences.",
    milestone2Year: "2020",
    milestone2Title: "Specialty in Radiation Oncology",
    milestone2Desc:
      "Graduated from Ahvaz Jundishapur University of Medical Sciences. Specialty thesis on adding lovastatin to chemoradiotherapy for head and neck squamous cell carcinoma.",
    milestone3Year: "2021–2026",
    milestone3Title: "Omid Cancer Center, Ahvaz",
    milestone3Desc:
      "Clinical practice focused on neuro-oncology and tumors of the central nervous system.",
    milestone4Year: "2024",
    milestone4Title: "International Clinical Oncology Congress",
    milestone4Desc: "Took part in the rectal cancer panel.",
    milestone5Year: "Autumn 2025",
    milestone5Title: "Breast Cancer Conference & Teaching",
    milestone5Desc:
      "Organized the triple-negative breast cancer panel at a one-day conference in Ahvaz, and led training sessions on contouring and treatment planning in neuro-oncology at Omid Cancer Center.",
    publications: {
      heading: "Published Papers",
      items: [
        {
          year: "2015",
          title:
            "Comparison of Demographic and Diagnostic Characteristics of Iranian Inpatients With Bipolar I Disorder to Western Counterparts.",
          journal: "Iranian Journal of Psychiatry and Behavioral Sciences",
          details: "2015;9(2):e839",
          doi: "10.17795/ijpbs839",
        },
        {
          year: "2016",
          title:
            "Demographic and Diagnostic Features of 3147 Inpatients With Mood Disorders in Iran.",
          journal: "Iranian Journal of Psychiatry and Behavioral Sciences",
          details: "2016;10(3):e2298",
          doi: "10.17795/ijpbs-2298",
        },
        {
          year: "2022",
          title:
            "A Phase III Randomized Clinical Trial Study of Chemoradiation using Lovastatin/Cisplatin in Patients with Head and Neck Squamous Cell Carcinoma.",
          journal: "Middle East Journal of Cancer",
          details: "2022;13(1):120–127",
          doi: "10.30476/mejc.2021.87318.1407",
        },
      ],
    },
    publicationsCTA: "View Publications",
    professionalMemberships: {
      heading: "Professional Memberships",
      items: [
        {
          type: "professional_membership",
          name: "Iranian Society of Radiation Oncology",
          description: "Member of the Iranian Society of Radiation Oncology.",
        },
        {
          type: "professional_membership",
          name: "European Society for Radiotherapy and Oncology",
          abbreviation: "ESTRO",
          description:
            "Member of the European Society for Radiotherapy and Oncology (ESTRO).",
        },
        {
          type: "professional_membership",
          name: "European Association of Neuro-Oncology",
          abbreviation: "EANO",
          description:
            "Member of the European Association of Neuro-Oncology (EANO).",
        },
      ],
    },
    membershipsCTA: "View all memberships",
    coursesCTA: "View training courses",
    specializedCourses: {
      heading: "Specialized Courses",
      items: [
        "Online radiosurgery training course, organized by ESTRO.",
        "IMRT training course in Istanbul, Türkiye.",
      ],
    },
    thesisSupervisors: ["Dr. Sasan Zarmoju", "Dr. Hojatollah Shahbazian"],
  },
  services: {
    title: "Our Services",
    subtitle:
      "Comprehensive radiotherapy services using the latest technology and a personalized approach to care, with a special focus on neuro-oncology.",
    catalog: {
      eyebrow: "Treatment options",
      title: "Treatment Atlas",
      introduction:
        "Explore two groups of radiotherapy services, organized by the goal of treatment or the area being treated.",
      consultationNote:
        "At your consultation, the doctor will review your options based on the location of the lesion, your treatment goals, and your circumstances.",
      groups: [
        {
          id: "external-beam",
          title: "External Beam Radiation Therapy",
          codes: ["EBRT"],
          description:
            "A machine outside the body directs radiation to the area being treated.",
          branches: [
            {
              id: "definitive-perioperative",
              title: "Definitive Radiotherapy or Radiotherapy with Surgery",
              description:
                "Radiotherapy can be the main treatment or, when appropriate, be given before or after surgery.",
            },
            {
              id: "palliative",
              title: "Palliative Radiotherapy",
              description:
                "Used to relieve pain or other symptoms caused by cancer, including pain from bone metastases.",
            },
          ],
        },
        {
          id: "stereotactic",
          title: "Radiosurgery and Stereotactic Radiotherapy",
          codes: ["SRS", "FSRT", "SBRT"],
          description:
            "Forms of external beam radiotherapy that focus radiation precisely on a defined target.",
          branches: [
            {
              id: "brain",
              title: "Treatment for Brain Lesions",
              codes: ["SRS", "FSRT"],
              description:
                "For selected brain lesions, options include stereotactic radiosurgery and fractionated stereotactic radiotherapy, which is given over multiple sessions.",
            },
            {
              id: "body",
              title: "Stereotactic Body Radiotherapy",
              codes: ["SBRT"],
              description:
                "Focused radiotherapy for selected lesions outside the brain, including in these areas:",
              sites: ["Liver", "Lung", "Spine", "Pancreas", "Prostate"],
            },
          ],
        },
      ],
    } satisfies TreatmentCatalog,
    ctaTitle: "Not Sure Which Service You Need?",
    ctaSubtitle:
      "Our team can help you understand your options. Book a consultation or ask a question in the forum.",
    bookConsultation: "Book a Consultation",
    askForum: "Ask in the Forum",
    metaTitle: "Medical Services | Dr. Pari Ghadamgahi",
    metaDescription:
      "Explore definitive and palliative external beam radiation therapy (EBRT), stereotactic treatment for brain lesions (SRS and FSRT), and stereotactic body radiotherapy (SBRT).",
    breadcrumbHome: "Home",
    breadcrumbCurrent: "Medical Services",
    highlight1: "Targeted, high-precision treatment",
    highlight2: "Advanced technologies",
    highlight3: "A team of experienced specialists",
    ctaBadge: "Ready to Begin",
    statsTitle: "Our Services at a Glance",
    stat1Value: 6,
    stat1Suffix: "",
    stat1Label: "Specialized treatment areas",
    stat2Value: 2500,
    stat2Suffix: "+",
    stat2Label: "Patients cared for",
    stat3Value: 98,
    stat3Suffix: "%",
    stat3Label: "Patient satisfaction",
    stat4Value: 30,
    stat4Suffix: "",
    stat4Label: "Average minutes per session",
    journey: {
      title: "Your Treatment Journey",
      introduction:
        "What to expect from your first consultation through follow-up care.",
      points: [
        {
          title: "Consultation & Assessment",
          description:
            "A radiation oncologist reviews your medical history and imaging to choose the most suitable treatment option.",
        },
        {
          title: "Imaging & Planning",
          description:
            "CT simulation and advanced imaging are used to design a precise, fully personalized treatment plan (contouring and plan design).",
        },
        {
          title: "Treatment Sessions",
          description:
            "Short sessions of 15 to 30 minutes on advanced equipment, with continuous monitoring by the treatment team.",
        },
        {
          title: "Follow-up & Care",
          description:
            "Check-ups during treatment, follow-up imaging, review of your response to treatment, and ongoing support after your course ends.",
        },
      ],
    },
    faqTitle: "Frequently Asked Questions About Our Services",
    faqSubtitle:
      "Answers to the most common patient questions about our services and the treatment process.",
    faq: [
      {
        question: "How do I know which service is right for me?",
        answer:
          "At your initial consultation, a radiation oncologist will review your medical history and imaging and recommend the most suitable treatment. You can also post your question in the forum.",
      },
      {
        question: "Are all of these services offered at the same location?",
        answer:
          "Your initial visit and assessment take place at the office, but for treatment simulation and the treatment sessions themselves, you will be referred to a fully equipped radiotherapy center.",
      },
      {
        question: "What documents do I need to start treatment?",
        answer:
          "Please bring your medical records, biopsy results and recent imaging (CT, MRI or PET). If further tests are needed, you will be referred to reputable centers.",
      },
      {
        question: "How is the number of treatment sessions determined?",
        answer:
          "The number of sessions is set in your personalized treatment plan based on the type and size of the tumor, the goal of treatment and your overall health — from one to five sessions for radiosurgery to several weeks for conventional radiotherapy.",
      },
    ],
  },
  booking: {
    title: "Book an Appointment",
    subtitle:
      "Schedule your consultation or treatment session with Dr. Pari Ghadamgahi. We will contact you promptly to confirm your appointment.",
    formTitle: "Book Your Session",
    formSubtitle:
      "Fill out the form below and we will contact you to confirm your appointment.",
    wizardStepSession: "Session Type & Time",
    wizardStepDetails: "Contact Details",
    wizardBack: "Back",
    wizardNext: "Continue",
    wizardChooseTime:
      "To continue, choose a date and one of the available time slots.",
    wizardSummary: "Your selection",
    wizardChange: "Change",
    fullName: "Full Name *",
    namePlaceholder: "Your full name",
    phoneNumber: "Phone Number *",
    phonePlaceholder: "e.g. +98 912 345 6789",
    emailAddress: "Email *",
    emailPlaceholder: "you@example.com",
    sessionType: "Session Type *",
    sessionTypes: {
      "initial-consultation": "Initial Consultation",
      "treatment-planning": "Treatment Planning",
      "radiation-therapy": "Radiation Therapy Session",
      "follow-up": "Follow-up Appointment",
      "second-opinion": "Second Opinion",
    },
    preferredDate: "Preferred Date *",
    preferredTime: "Preferred Time *",
    selectTime: "Select a time",
    loadingSlots: "Loading available times…",
    noSlots:
      "No time slots are available on this date. Please choose another date.",
    selectDateFirst: "Select a date first to see available times",
    nextAvailable: "Next available date",
    invalidName: "Please enter your full name.",
    invalidEmail: "Please enter a valid email address.",
    invalidPhone: "Please enter a valid phone number.",
    today: "Today",
    trustNote:
      "Your information stays confidential · Appointments are confirmed within 1–2 business days.",
    sessionTypeHint: "Choose the type of appointment you need",
    sessionDescriptions: {
      "initial-consultation":
        "Meet with a specialist to discuss your diagnosis and treatment options",
      "treatment-planning":
        "Imaging and simulation to design your treatment plan",
      "radiation-therapy":
        "A scheduled treatment session on the linear accelerator",
      "follow-up": "A post-treatment check-up with your care team",
      "second-opinion":
        "An expert review of your current diagnosis or treatment plan",
    },
    metaTitle: "Book an Appointment | Dr. Pari Ghadamgahi",
    metaDescription:
      "Book a consultation or treatment appointment with Dr. Pari Ghadamgahi online. Choose your session type, date and time in under two minutes.",
    notes: "Additional Notes (Optional)",
    notesPlaceholder: "Anything else we should know about your needs...",
    successMessage:
      "Your booking request has been received! We will contact you to confirm your appointment.",
    referenceNumber: "Your booking reference number:",
    whatToExpect: "What to Expect",
    step1:
      "Submit your request using the form, with your preferred date and time.",
    step2:
      "We will contact you within 1–2 business days to confirm your appointment.",
    step3:
      "Bring any relevant medical records or imaging with you to the appointment.",
    step4: "Arrive 15 minutes early for your appointment.",
    contactInfo: "Contact Information",
    hours: "Hours",
    askFirstTitle: "Have a Question First?",
    askFirstText:
      "Visit our community forum to ask questions about treatment before booking. No registration needed.",
    visitForum: "Visit the Forum",
  },
  contact: {
    title: "Contact Us",
    subtitle:
      "We're here to help. Get in touch with any questions about our services, treatments or your own care.",
    formTitle: "Send Us a Message",
    formSubtitle:
      "Have a question or need more information? Fill out the form and our team will get back to you promptly.",
    yourName: "Your Name *",
    yourNamePlaceholder: "Your full name",
    subject: "Subject *",
    subjectPlaceholder: "What is this about?",
    message: "Message *",
    messagePlaceholder: "Write your message here...",
    successMessage: "Your message has been sent! We'll be in touch soon.",
    contactInformation: "Contact Information",
    address: "Address",
    phone: "Phone",
    email: "Email",
    officeHours: "Office Hours",
    saturdayThursday: "Saturday, Sunday, Tuesday",
    preferForumTitle: "Prefer to Ask in the Forum?",
    preferForumText:
      "Join our community forum to ask questions and get support — no account needed.",
    visitForum: "Visit the Forum",
    quickCall: "Quick Call",
    sendMessage: "Send a Message",
    mapCardTitle: "Office Location",
    feature1Label: "Fast Response",
    feature1Sub: "As quickly as possible",
    feature2Label: "Personalized Care",
    feature2Sub: "Tailored to your needs",
    feature3Label: "Easy Booking",
    feature3Sub: "Online and by phone",
    consultTitle: "Need a Specialist Consultation?",
    consultText: "Dr. Pari Ghadamgahi is ready to answer your questions.",
    consultCta: "Online Consultation",
    openNow: "Open now",
    closedNow: "Closed now",
    loadMap: "Show Interactive Map",
    openInMaps: "Open in Google Maps",
    invalidName: "Please enter your full name.",
    invalidEmail: "Please enter a valid email address.",
    invalidSubject: "Please enter a subject.",
    invalidMessage: "Please write your message (at least 10 characters).",
  },
  forum: {
    title: "Community Forum",
    subtitle:
      "Ask questions, share your experiences, and get support from specialists and other patients. No account needed — just post with your name.",
    recentQuestions: "Recent Questions",
    noQuestions: "No questions yet",
    beFirst: "Be the first to ask a question in the forum!",
    replies: "replies",
    newQuestionTitle: "Ask a New Question",
    newQuestionSubtitle: "No account needed — just enter your name!",
    yourName: "Your Name *",
    namePlaceholder: "e.g. Sarah",
    category: "Category *",
    categories: {
      general: "General Questions",
      treatment: "Treatment & Side Effects",
      support: "Support & Coping",
      other: "Other",
    },
    questionTitle: "Question Title *",
    questionTitlePlaceholder:
      "e.g. What should I expect at my first radiotherapy session?",
    yourQuestion: "Your Question *",
    questionPlaceholder:
      "Describe your question in detail so others can help you better...",
    postQuestion: "Post Question",
    posting: "Posting...",
    successPost: "Your question has been posted!",
    postNotFound: "Post Not Found",
    postNotFoundText:
      "The post you're looking for doesn't exist or has been removed.",
    backToForum: "Back to Forum",
    noRepliesYet: "No replies yet",
    beFirstReply: "Be the first to reply to this question!",
    postReply: "Post Reply",
    replyTitle: "Post a Reply",
    replySubtitle: "No account needed — just enter your name!",
    yourReply: "Your Reply *",
    replyPlaceholder: "Share your thoughts, experience or answer...",
    successReply: "Your reply has been posted!",
    replyCount: "replies",
    originalPost: "Original Post",
    officialResponse: "Official Response",
    officialResponses: "Official Responses",
    leaveReply: "Leave a Reply",
    askQuestionCta: "Ask a Question",
    sortNewest: "Newest",
    sortMostReplied: "Most Replied",
    loadMoreReplies: "Show more replies",
    previousReplies: "Previous replies",
  },
  admin: {
    loginTitle: "Admin Login",
    loginSubtitle:
      "Log in to the admin dashboard to manage bookings, forum posts and messages.",
    password: "Password",
    passwordPlaceholder: "Enter the admin password",
    totpLabel: "Two-Factor Code",
    totpPlaceholder: "6-digit code",
    loginButton: "Log In",
    loggingIn: "Logging in...",
    defaultPasswordNote:
      "Default password: admin123 — set the ADMIN_PASSWORD variable to change it.",
    invalidPassword: "Invalid password",
    dashboard: "Admin Dashboard",
    clinicManagement: "Practice Management – Dr. Pari Ghadamgahi",
    overview: "Overview",
    analytics: "Analytics",
    bookings: "Bookings",
    forumPosts: "Forum Posts",
    messages: "Messages",
    leads: "Leads",
    blogComments: "Blog Comments",
    totalBookings: "Total Bookings",
    pendingBookings: "Pending Bookings",
    confirmedBookings: "Confirmed Bookings",
    forumReplies: "Forum Replies",
    blogPosts: "Blog Posts",
    contactMessages: "Contact Messages",
    noBookings: "No bookings yet.",
    noPosts: "No forum posts yet.",
    noMessages: "No messages yet.",
    bookingRequests: "Booking Requests",
    forumModeration: "Forum Moderation",
    email: "Email:",
    phone: "Phone:",
    session: "Session:",
    preferred: "Preferred time:",
    notes: "Notes:",
    submitted: "Submitted:",
    deleteBookingConfirm: "Delete this booking?",
    deletePostConfirm: "Delete this post and all of its replies?",
    deleteMessageConfirm: "Delete this message?",
    by: "By",
    from: "From",
    status: {
      pending: "Pending",
      confirmed: "Confirmed",
      cancelled: "Cancelled",
      completed: "Completed",
    },
    availability: "Availability",
    availabilitySettings: "Availability Settings",
    availabilityDescription:
      "Set the first available booking date, booking window, session duration and weekly working hours.",
    globalSettings: "General Settings",
    firstAvailableDate: "First Available Date",
    firstAvailableDateHint: "Bookings can't be made before this date.",
    bookingWindowDays: "Booking Window (days)",
    bookingWindowDaysHint: "How far ahead patients can book.",
    sessionDuration: "Session Duration (minutes)",
    sessionDurationHint: "Length of each booking slot.",
    saveGlobalSettings: "Save General Settings",
    saving: "Saving...",
    weeklySchedule: "Weekly Schedule",
    weeklyScheduleHint:
      "Turn bookable days on or off and set the working hours for each day.",
    closed: "Closed",
    start: "Start",
    end: "End",
    globalSettingsSaved: "General availability settings saved successfully.",
    dayScheduleUpdated: "Day schedule updated successfully.",
    failedToLoadAvailability: "Failed to load availability settings",
    failedToSaveSettings: "Failed to save settings",
    failedToUpdateDaySlot: "Failed to update the day's schedule",
    blockedTimeSlots: "Blocked Time Slots",
    blockedTimeSlotsHint:
      "Block times when the practice is unavailable (e.g. already booked, holidays).",
    blockTimeSlot: "Block a Time Slot",
    date: "Date",
    time: "Time",
    reason: "Reason",
    reasonPlaceholder: "e.g. Already booked, holiday, maintenance...",
    blockTime: "Block",
    blocking: "Blocking...",
    blockedSlotsList: "Currently Blocked Slots",
    noBlockedSlots: "There are no blocked time slots.",
    slotBlocked: "Time slot blocked successfully.",
    slotUnblocked: "Time slot unblocked successfully.",
    blockTimeRequired: "Please select a date and time to block.",
    failedToLoadUnavailableSlots: "Failed to load blocked time slots",
    failedToBlockSlot: "Failed to block time slot",
    failedToUnblockSlot: "Failed to unblock time slot",
    unblockTime: "Unblock",
    unblockTimeConfirm: "Remove this blocked time slot?",
  },

  article: {
    aiDisclosure:
      "These articles were researched and edited with AI assistance.",
  },
};

export default en;
