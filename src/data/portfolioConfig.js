import projectCradleImg from '../assets/projects/project-cradle.jpg'
import projectCmosImg from '../assets/projects/project-cmos-opamp.jpg'
import projectTrafficImg from '../assets/projects/project-traffic-light.jpg'
import projectLabviewImg from '../assets/projects/project-labview-temp.jpg'

/**
 * CENTRALIZED PORTFOLIO CONTENT CONFIG
 * Hydrated completely from the resume of SATHYAPRIYA T
 */

export const portfolioConfig = {
  brand: {
    monogram: 'Sathyapriya T',
    namePlaceholder: 'Sathyapriya T',
    rolePlaceholder: 'VLSI Engineer & LabVIEW Developer',
    locationPlaceholder: 'Namakkal · Mahendra Engineering College',
    availabilityPlaceholder: 'Embedded & VLSI Engineer · Certified NI CLAD LabVIEW Developer',
    emailPlaceholder: 'sathyapriyathiyagarajan4@gmail.com',
    phonePlaceholder: '+91 7010353549',
    linkedinUrl: 'https://www.linkedin.com/in/sathyapriya-t-ece',
    resumeSlotNote: "Honor's in VLSI · 9.37 CGPA",
  },

  navigation: [
    { id: 'hero', label: 'Home' },
    { id: 'about', label: 'Summary' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'playground', label: 'Highlights' },
    { id: 'contact', label: 'Contact' },
  ],

  hero: {
    headlineLine1: 'Precision in',
    headlineAccent: 'VLSI, RTL &',
    headlineLine2: 'LabVIEW engineering.',
    subheadlinePlaceholder:
      'VLSI Engineer, Certified NI CLAD LabVIEW Developer, and ECE student skilled in CMOS analog design, Verilog/SystemVerilog RTL & verification, PCB layout, and real-time hardware test automation.',
    primaryCta: 'Explore Projects',
    secondaryCta: 'Get in Touch',
    portraitBadge: 'Sathyapriya T · VLSI & LabVIEW',
    portraitNote: "Honor's in VLSI · CGPA 9.37 (93%) · Namakkal",
    marqueeItems: [
      'Verilog HDL & SystemVerilog',
      'Cadence Virtuoso · Genus · Innovus',
      'NI CLAD LabVIEW Developer',
      'ASIC & FPGA Design Flow',
      'Xilinx Vivado & ModelSim',
      'UART · SPI · I2C Protocols',
      'KiCad & EasyEDA PCB Design',
      'NASSCOM AI · JLPT N5/N4',
    ],
  },

  about: {
    eyebrow: 'Summary & Profile',
    title: 'Bridging VLSI silicon design, verification & test automation',
    scrubStatement:
      'Certified NI CLAD LabVIEW Developer and ECE student combining CMOS analog & RTL-to-GDSII VLSI expertise with real-time hardware testing, embedded prototyping, and global engineering collaboration.',
    tabs: [
      {
        id: 'story',
        label: 'Summary',
        heading: 'VLSI Engineer & Certified NI CLAD LabVIEW Developer',
        paragraphs: [
          'VLSI Engineer, Certified NI CLAD LabVIEW Developer, and ECE student skilled in test automation, data acquisition, and GUI development. Proficient in real-time hardware testing, sensor interfacing, and signal analysis using LabVIEW.',
          'Strong foundation in VLSI design, Verilog HDL, and RTL coding with hands-on industry experience across Cadence, ModelSim, and Xilinx Vivado alongside Python, C, and Java.',
        ],
      },
      {
        id: 'craft',
        label: 'VLSI & Embedded',
        heading: 'Analog IC, Digital RTL & Hardware Prototyping',
        paragraphs: [
          'Experienced in designing CMOS analog circuits (Current Mirrors, Differential Amplifiers, Two-Stage Op-Amps) in Cadence Virtuoso and developing digital RTL modules (FSMs, Counters, Registers, FIFO) with SystemVerilog testbenches and assertions.',
          'Hands-on across ASIC & FPGA flows (Synthesis, STA, Floorplanning, Placement & Routing), low-power clock gating, UART/SPI/I2C protocols, and embedded/PCB prototyping using Arduino, Proteus, Tinkercad, KiCad, and EasyEDA.',
        ],
      },
      {
        id: 'outside',
        label: 'AI & Global Ready',
        heading: 'Cross-Disciplinary Certifications & Languages',
        paragraphs: [
          "Graduated with Bachelor of Engineering in Electronics and Communication Engineering (Honor's in VLSI, 9.37 CGPA / 93%) at Mahendra Engineering College, Namakkal.",
          'Certified in Artificial Intelligence (NASSCOM) and Japanese spoken proficiency (JLPT N5/N4 level), fostering effective global collaboration across multidisciplinary engineering projects.',
        ],
      },
    ],
    visualSlotBadge: 'Sathyapriya T · Namakkal',
    visualSlotNote: "B.E. ECE (Honor's in VLSI) · Mahendra Engineering College",
    highlights: [
      {
        id: 'metric-1',
        value: '9.37',
        label: 'CGPA (93%)',
        detail: "B.E. ECE · Honor's in VLSI",
      },
      {
        id: 'metric-2',
        value: '3',
        label: 'Industry Roles',
        detail: 'VLSI · LabVIEW · Embedded/PCB',
      },
      {
        id: 'metric-3',
        value: 'CLAD',
        label: 'NI LabVIEW Certified',
        detail: 'NASSCOM AI · JLPT N5/N4',
      },
    ],
  },

  skills: {
    eyebrow: 'Skills & Technical Knowledge',
    title: 'Software tools, VLSI flows & hardware craft',
    subtitle:
      'Complete technical skill set covering RTL design & verification, ASIC/low-power flows, analog IC design, PCB layout, embedded systems, and LabVIEW automation.',
    categories: ['All', 'VLSI & RTL', 'Analog & ASIC', 'Embedded & PCB', 'LabVIEW & Software'],
    items: [
      {
        id: 'cap-1',
        category: 'VLSI & RTL',
        title: 'RTL Design, Digital Logic & Verification',
        description:
          'Combinational & sequential logic design (FSMs, Registers, Counters, Multiplexers, Flip-Flops), Verilog HDL synthesis-ready coding, SystemVerilog testbenches, functional verification, assertions, and waveform analysis.',
        level: 95,
        tags: ['Verilog HDL', 'SystemVerilog', 'FSMs & FIFO', 'ModelSim', 'Xilinx Vivado'],
      },
      {
        id: 'cap-2',
        category: 'Analog & ASIC',
        title: 'ASIC Design Flow, Low-Power & Analog IC',
        description:
          'RTL-to-GDSII flow (Logic Synthesis, Static Timing Analysis, Floorplanning, Placement & Routing), low-power clock gating & area/power/timing optimization, plus CMOS Current Mirrors, Differential Amplifiers & Op-Amps.',
        level: 92,
        tags: ['Cadence Virtuoso', 'Genus & Innovus', 'Incisive', 'RTL-to-GDSII & STA', 'Clock Gating'],
      },
      {
        id: 'cap-3',
        category: 'Embedded & PCB',
        title: 'Embedded Systems, Protocols & PCB Design',
        description:
          'Microcontroller & sensor interfacing, UART/SPI/I2C communication protocols, embedded C programming, hardware debugging, schematic capture, component selection, PCB layout, routing, and Gerber generation.',
        level: 90,
        tags: ['KiCad & EasyEDA', 'Arduino IDE', 'Proteus & Tinkercad', 'UART / SPI / I2C', 'Gerber Generation'],
      },
      {
        id: 'cap-4',
        category: 'LabVIEW & Software',
        title: 'NI LabVIEW Automation & Programming',
        description:
          'Certified NI CLAD developer in Virtual Instrumentation, VI creation, signal acquisition, signal monitoring, real-time hardware testing, and GUI applications alongside Python, C, and Java.',
        level: 93,
        tags: ['NI LabVIEW (CLAD)', 'DAQ & Signal Analysis', 'Python', 'C / Embedded C', 'Java'],
      },
    ],
  },

  projects: {
    eyebrow: 'Engineering Projects',
    title: 'Hardware, VLSI & automation builds',
    subtitle:
      'Filter by engineering domain or click any project to inspect architecture details, tools used, and measured performance outcomes.',
    categories: ['All', 'VLSI & Analog', 'RTL & HDL', 'Embedded Systems', 'LabVIEW'],
    items: [
      {
        id: 'proj-01',
        index: '01',
        category: 'Embedded Systems',
        year: 'Major Project',
        title: 'Smart Automated Cradle System for Babies',
        tagline:
          'Arduino-based smart cradle integrating sound, temperature, and moisture sensors with automated rocking and real-time alert notifications.',
        role: 'Arduino & Sensor Integration',
        artVariant: 'still',
        imageSrc: projectCradleImg,
        tags: ['Arduino', 'Sound & Moisture Sensors', 'Temperature Sensor', 'Power Optimization'],
        caseStudy: {
          overview:
            'Designed a Smart Automated Cradle using Arduino with integrated sound, temperature, and moisture sensors to monitor infant comfort continuously and trigger automated responses.',
          challenge:
            'Maintaining reliable multi-sensor data accuracy while keeping continuous monitoring responsive and minimizing power consumption during automated rocking.',
          solution:
            'Integrated calibrated sound, temperature, and moisture sensing with automated rocking logic, real-time alerts, and an optimized power management strategy.',
          impact: [
            'Achieved 95% multi-sensor data accuracy',
            'Improved soothing efficiency by 30% & monitoring efficiency by 90%',
            'Optimized power management cut energy usage by 25%',
          ],
          galleryFrames: [
            { label: 'Sensor & Arduino Architecture', variant: 'still', imageSrc: projectCradleImg },
            { label: 'Automated Control Logic', variant: 'studio' },
            { label: 'Power Efficiency Profile', variant: 'horizon' },
          ],
        },
      },
      {
        id: 'proj-02',
        index: '02',
        category: 'VLSI & Analog',
        year: 'Cadence Virtuoso',
        title: 'CMOS Operational Amplifier Design using Cadence Virtuoso',
        tagline:
          'Two-stage CMOS op-amp targeting ADCs and signal conditioning circuits, achieving ~80 dB open-loop gain and >60° phase margin.',
        role: 'Analog IC Design',
        artVariant: 'arch',
        imageSrc: projectCmosImg,
        tags: ['Cadence Virtuoso', 'Two-Stage CMOS', '~80 dB Gain', '>60° Phase Margin'],
        caseStudy: {
          overview:
            'Designed a two-stage CMOS operational amplifier using Cadence Virtuoso, targeting high-performance analog applications such as ADCs and signal conditioning circuits.',
          challenge:
            'Achieving high gain, sufficient phase margin, and slew rate within strict design constraints to ensure stability and fast transient response.',
          solution:
            'Optimized transistor sizing, compensation capacitor, and bias current to balance power consumption, silicon area, and frequency response.',
          impact: [
            'Open-loop gain of ~80 dB for precision analog signal conditioning',
            'Phase margin >60° with slew rate tuned for fast transient stability',
            'Balanced power, area, and frequency response optimization',
          ],
          galleryFrames: [
            { label: 'Two-Stage Schematic Topology', variant: 'arch', imageSrc: projectCmosImg },
            { label: 'AC Gain & Phase Response', variant: 'horizon' },
            { label: 'Bias & Sizing Optimization', variant: 'still' },
          ],
        },
      },
      {
        id: 'proj-03',
        index: '03',
        category: 'RTL & HDL',
        year: 'Xilinx Vivado',
        title: 'Smart Traffic Light Controller Using Verilog HDL',
        tagline:
          'FSM-based T-intersection controller with sensor-based adaptive control, improving signal timing by 30% with 100% functional coverage.',
        role: 'RTL Design & Verification',
        artVariant: 'horizon',
        imageSrc: projectTrafficImg,
        tags: ['Verilog HDL', 'FSM Controller', 'Xilinx Vivado', '50+ Test Cases'],
        caseStudy: {
          overview:
            'Designed an FSM-based Smart Traffic Light Controller using Verilog HDL for a T-intersection with integrated sensor-based adaptive control to enhance traffic flow and safety.',
          challenge:
            'Eliminating static signal timing bottlenecks while verifying all state transitions across adaptive sensor edge cases.',
          solution:
            'Implemented synthesis-ready FSM Verilog RTL with adaptive sensor inputs and verified full state coverage in Xilinx Vivado.',
          impact: [
            'Improved signal timing efficiency by 30%',
            'Achieved 100% functional coverage with 50+ test cases in Vivado',
            'Integrated sensor-based adaptive control for safer traffic flow',
          ],
          galleryFrames: [
            { label: 'FSM State Diagram & RTL', variant: 'horizon', imageSrc: projectTrafficImg },
            { label: 'Vivado Waveform Simulation', variant: 'arch' },
            { label: 'Adaptive Timing Coverage', variant: 'studio' },
          ],
        },
      },
      {
        id: 'proj-04',
        index: '04',
        category: 'LabVIEW',
        year: 'NI LabVIEW',
        title: 'LabVIEW-Based Temperature Monitoring System',
        tagline:
          'Virtual real-time temperature monitoring system featuring waveform charts, numeric indicators, and high/low threshold alert logic.',
        role: 'LabVIEW VI Developer',
        artVariant: 'studio',
        imageSrc: projectLabviewImg,
        tags: ['NI LabVIEW', 'Waveform Charts', 'Case Structures', 'Comparators'],
        caseStudy: {
          overview:
            'Designed a virtual temperature monitoring system using simulated sensor input in NI LabVIEW, simulating a responsive real-time monitoring setup.',
          challenge:
            'Displaying continuous thermal readings clearly while executing deterministic high/low threshold alerts in real time.',
          solution:
            'Utilized waveform charts and numeric indicators for continuous plotting, paired with Case Structures and Comparators for threshold alert logic.',
          impact: [
            'Continuous temperature visualization via waveform charts & indicators',
            'High/low threshold alert logic using Case Structures & Comparators',
            'Clean real-time virtual instrumentation GUI design',
          ],
          galleryFrames: [
            { label: 'Front Panel GUI & Charts', variant: 'studio', imageSrc: projectLabviewImg },
            { label: 'Block Diagram & Comparators', variant: 'still' },
            { label: 'Threshold Alert Simulation', variant: 'horizon' },
          ],
        },
      },
    ],
  },

  experience: {
    eyebrow: 'Experience & Education',
    title: 'Work experience & academic credentials',
    subtitle:
      'Select any role or credential to view detailed VLSI, LabVIEW, and Embedded/PCB engineering contributions.',
    work: [
      {
        id: 'exp-1',
        period: 'AUG 2026 – Present',
        role: 'Embedded & VLSI Engineer',
        organization: 'Pumo Technovation Pvt. Ltd.',
        location: 'Analog IC · RTL · ASIC & FPGA Flows',
        summary:
          'Designing CMOS analog blocks in Cadence Virtuoso, developing Verilog RTL & SystemVerilog verification suites, and executing ASIC/FPGA design flows with serial communication protocols.',
        highlights: [
          'Design CMOS analog circuits such as Current Mirrors, Differential Amplifiers and Two-Stage Op-Amps using Cadence Virtuoso.',
          'Develop digital RTL modules using Verilog HDL, including FSMs, Counters, Registers and FIFO.',
          'Work on SystemVerilog testbenches, Functional Verification and Assertions.',
          'Gain hands-on experience in ASIC and FPGA design flows, including Synthesis, STA, Placement and Routing.',
          'Work with UART, SPI and I2C communication protocols.',
          'Perform circuit simulation, waveform analysis and design optimization using Cadence and Xilinx tools.',
        ],
      },
      {
        id: 'exp-2',
        period: 'JUNE 2026',
        role: 'LabVIEW Engineer',
        organization: 'Yasika Industries',
        location: 'Transformer Testing & Automation',
        summary:
          'Developed LabVIEW automation programs for step-up transformer testing, data acquisition, signal monitoring, and performance analysis.',
        highlights: [
          'Gained hands-on experience in developing LabVIEW programs for transformer testing and monitoring applications.',
          'Learned the step-by-step manufacturing and working principles of step-up transformers, including testing procedures and performance analysis.',
          'Practiced various LabVIEW functions, programming structures, data acquisition, signal monitoring, and automation techniques for transformer-related applications.',
        ],
      },
      {
        id: 'exp-3',
        period: 'JULY 2025',
        role: 'Embedded Systems & PCB Design',
        organization: 'Melss Systems & Services Pvt. Ltd.',
        location: 'Hardware Integration & PCB Layout',
        summary:
          'Hands-on training and implementation across embedded hardware interfacing, electronic component integration, and PCB design & development.',
        highlights: [
          'Gained practical exposure to Embedded Systems and hardware development.',
          'Worked on embedded system-based applications and hardware interfacing.',
          'Gained hands-on experience in PCB design and development.',
          'Worked with electronic components, circuit connections, and hardware integration.',
          'Developed practical knowledge of embedded hardware and PCB-based implementation.',
        ],
      },
    ],
    education: [
      {
        id: 'edu-1',
        period: 'MAY 2024',
        role: 'Bachelor of Engineering — Electronics and Communication Engineering',
        organization: 'Mahendra Engineering College, Namakkal',
        location: "Specialization: Honor's in VLSI · CGPA: 9.37 (93%)",
        summary:
          "Completed B.E. in Electronics and Communication Engineering with Honor's specialization in VLSI, achieving 93% (9.37 CGPA).",
        highlights: [
          "Specialization: Honor's in VLSI with 9.37 CGPA (93% aggregate)",
          'Strong foundation across Digital Logic, Analog IC, RTL-to-GDSII, Embedded Systems & LabVIEW',
          'Completed Major Project: Smart Automated Cradle System for Babies (95% sensor accuracy)',
        ],
      },
      {
        id: 'edu-2',
        period: 'Certification',
        role: 'Certified NI CLAD LabVIEW Developer & NASSCOM AI',
        organization: 'National Instruments (NI) & NASSCOM FutureSkills',
        location: 'Test Automation · AI · JLPT N5/N4',
        summary:
          'Certified NI CLAD LabVIEW Developer, NASSCOM AI Certified, and proficient in spoken Japanese (JLPT N5/N4) for global engineering collaboration.',
        highlights: [
          'NI CLAD Certified LabVIEW Developer — skilled in DAQ, signal analysis & real-time testing',
          'Certified in Artificial Intelligence (NASSCOM)',
          'Spoken proficiency in Japanese (JLPT N5/N4 equivalent)',
        ],
      },
    ],
  },

  playground: {
    eyebrow: 'Visual Highlights',
    title: 'Key engineering snapshots',
    subtitle:
      'Hover over any panel or switch to the Photo Stack to explore featured VLSI, RTL, Embedded, and LabVIEW engineering builds.',
    frames: [
      {
        id: 'vis-1',
        tag: 'VLSI',
        title: 'Two-Stage CMOS Op-Amp (~80 dB)',
        caption: 'Cadence Virtuoso schematic, Bode response & wafer probe setup',
        variant: 'arch',
        imageSrc: projectCmosImg,
      },
      {
        id: 'vis-2',
        tag: 'RTL',
        title: 'Verilog FSM Traffic Controller',
        caption: 'Vivado simulation waveforms, FSM & 100% functional coverage',
        variant: 'horizon',
        imageSrc: projectTrafficImg,
      },
      {
        id: 'vis-3',
        tag: 'EMBEDDED',
        title: 'Smart Automated Cradle (Arduino)',
        caption: 'Sound, temperature & moisture sensing with automated rocking',
        variant: 'still',
        imageSrc: projectCradleImg,
      },
      {
        id: 'vis-4',
        tag: 'LABVIEW',
        title: 'NI CLAD Temperature Monitoring VI',
        caption: 'LabVIEW front panel waveform charts, DAQ & block diagram',
        variant: 'studio',
        imageSrc: projectLabviewImg,
      },
    ],
  },

  contact: {
    eyebrow: 'Get in Touch',
    title: 'Let’s connect & collaborate',
    subtitle:
      'Based in Namakkal — open to VLSI Engineer, RTL Design/Verification, Embedded Systems, and LabVIEW Engineer opportunities.',
    socials: [
      {
        label: 'LinkedIn',
        handle: 'linkedin.com/in/sathyapriya-t-ece',
        href: 'https://www.linkedin.com/in/sathyapriya-t-ece',
      },
      {
        label: 'Email',
        handle: 'sathyapriyathiyagarajan4@gmail.com',
        href: 'mailto:sathyapriyathiyagarajan4@gmail.com',
      },
      {
        label: 'Phone',
        handle: '+91 7010353549 (Namakkal)',
        href: 'tel:+917010353549',
      },
      {
        label: 'Languages',
        handle: 'English · Japanese (JLPT N5/N4)',
        href: '#about',
      },
    ],
  },
}
