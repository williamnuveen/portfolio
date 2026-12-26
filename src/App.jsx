import React, { useState, useEffect, useRef } from 'react';

// ─── CONTENT (formerly data.js) ───
// ─── PAGE DATA ────────────────────────────────────────────────
const careerPages = {
  'multiply-labs': {
    resumeCompany: 'Multiply Labs Inc.',
    company: 'Multiply Labs',
    role: 'Senior Robotics Hardware Engineer – Consumables R&D',
    dates: 'Dec. 2024 – Present',
    location: 'San Francisco, CA',
    tagline: 'Automating the future of cell therapy manufacturing.',
    heroImage: null, // replace with: 'multiply_labs_hero.jpg'
    highlights: [{"heading": "Senior Robotics Hardware Engineer – Consumables R&D · May 2026 – Present", "items": ["Lead consumables designer for robotic automation of the Rotea cell-therapy instrument; designed the cartridge, consumable, and hardware interface that let a robotic arm run the Rotea autonomously, end to end.", "Led design of Multiply Labs' pharmaceutical-grade (GMP) bag cartridge through Alpha, Beta, and Gamma revisions, improving reliability, robotic pick-and-place success rate, and GMP manufacturability while cutting customer assembly time from 15 minutes to 2.", "Redesigned a peristaltic pumping bag cartridge attachment as an injection-molded part, cutting per-use cost from $100 to $4.00 (~96%) while simplifying assembly and improving cell and fluid pumping performance.", "Support consumables and hardware for robotic cluster deployments and daily operation at 3 large cell-therapy customers.", "Managed a summer mechanical engineering intern: defined project scopes and goals, tracked progress, and provided day-to-day mentorship and technical direction."]}, {"heading": "Advanced Robotics Hardware Engineer – Consumables R&D · Dec. 2024 – May 2026", "items": ["Joined as the second hire on the consumables design team; designed injection-molded single-use and reusable pharmaceutical-grade consumables for robotic cell-therapy manufacturing.", "Led Multiply Labs' largest customer pilot to date (6 cell-therapy batches/day, 20 hrs/day, for 12 continuous days), achieving a 100% batch success rate.", "Owned the pilot's full consumables and hardware stack (cartridge and consumable manufacturing, robot builds, cluster upgrades, and hardware testing), keeping the system production-ready for the full run.", "Designed, fabricated, and tested calibration and leveling jigs used to bring up and calibrate 4 robotic clusters, enabling accurate pick-and-place across the fleet.", "Built and deployed Multiply Labs' first customer robotic cell-therapy manufacturing system, for Legend Biotech."]}],
    sections: [
      {
        heading: 'The Problem We\'re Solving',
        body: `CAR-T cell therapy is one of the most promising cancer treatments ever developed — a living medicine where a patient's own immune cells are reprogrammed to hunt and destroy tumors. But manufacturing it is painstakingly manual. Every batch requires dozens of precise, sterile handling steps performed by trained technicians in specialized cleanrooms. It's slow, expensive, and prone to variability that can affect patient outcomes.\n\nMultiply Labs is building the robotic infrastructure to automate this process end-to-end — making life-saving therapies faster, cheaper, and more reliably available to the patients who need them.`
      },
      {
        heading: 'My Role: Consumables & Cartridge Design',
        body: `I focus on the physical interface between the robotic system and the biological process — the consumables and cartridges that make sterile, automated cell manufacturing possible.\n\nDesigning consumables for therapeutic robotics is a uniquely constrained discipline. Every part must be biocompatible, sterilizable, and manufacturable at scale. Fluid paths must be dead-volume-minimized to avoid losing precious patient cells. Connections must be leak-proof under automation forces, yet simple enough for robotic end effectors to handle reliably. Tolerances must be tight enough for process repeatability, but forgiving enough for high-volume injection molding.\n\nI work at the intersection of mechanical design, materials science, and manufacturing engineering to develop cartridges that the robotic arms can load, engage, process through, and dispose of — all without human intervention.`
      },
      {
        heading: 'Design Philosophy',
        body: `Consumable design for biotech robotics is fundamentally different from industrial tooling. The parts are small, the stakes are high, and the manufacturing volumes range from early clinical (hundreds) to commercial scale (tens of thousands). This means designing for DFM&A from day one — not as an afterthought.\n\nI apply GD&T-driven tolerance stacks to ensure robotic pick-and-place reliability, use Onshape for rapid design iteration with full version control across the team, and prototype aggressively with 3D printing before committing to tooling. Every gram of material, every microliter of dead volume, and every assembly step gets scrutinized.`
      },
      {
        heading: 'Key Partners',
        body: `Our system integrates with best-in-class partners across the biotech and robotics ecosystem: ThermoFisher for bioprocessing instrumentation, Nvidia Isaac for simulation and robotics AI, AstraZeneca and Legend Biotech for cell therapy manufacturing collaboration. Building hardware that interfaces cleanly with each of these platforms is a core part of what I do.`
      }
    ],
    pressLinks: [
      { label: 'AstraZeneca Collaboration', href: 'https://www.businesswire.com/news/home/20260127453159/en/Multiply-Labs-Announces-New-Collaboration-to-Automate-Cell-Therapy-Manufacturing-with-Robotics' },
      { label: 'Nvidia Isaac Partnership', href: 'https://blogs.nvidia.com/blog/multiply-labs-isaac-omniverse/' },
      { label: 'Team Spotlight', href: 'https://www.linkedin.com/posts/engineeringexcellence-robotics-biomanufacturing-ugcPost-7344144321194901504-s3Ux' },
    ]
  },
  'ocado': {
    company: 'Ocado Technology',
    resumeCompany: 'Ocado Technology (formerly Kindred AI)',
    role: 'Mechanical Engineer II – Robotics Product Development',
    dates: 'Sept. 2022 – Dec. 2024',
    location: 'San Francisco, CA',
    tagline: 'Building the AI-driven robotic systems powering next-generation e-commerce fulfillment.',
    heroImage: 'Ocado_Robot_Picking.jpg',
    featuredHighlights: [0, 1, 4],
    highlights: [{"heading": "Highlights", "items": ["Core mechanical designer of Ocado's first AI-driven robotic depalletizing and palletizing system, from design through a proof-of-concept deployment at an Ocado fulfillment center.", "Raised robotic pick-and-place accuracy from 75% to 98% by selecting and integrating depth/RGB cameras, increasing successful picks per hour by ~30%.", "Co-designed an electromechanical end-effector (sensors, actuators, pneumatics) capable of handling cases up to 80 lb across a wider range of grocery items.", "Led hardware design and integration of a traveling trade-show version of Ocado's autonomous case-handling cell, integrated with 6 River Systems' pallet AMR.", "Managed cross-functional installation and integration of the San Francisco proof-of-concept depalletizing test cell, which led to funding approval for the program.", "Ran load calculations and structural FEA to anchor a 1,250 lb robot arm and pedestal to concrete, specifying anchors and adhesives to meet safety requirements."]}],
    sections: [
      {
        heading: 'The Work',
        body: `Depalletizing and palletizing are the first and last operations in a warehouse: unloading the pallets that arrive and building the pallets that leave. I was one of four mechanical engineers on the team that developed Ocado's first AI-driven case-handling robot to automate them.\n\nIn the feasibility phase we researched end-effector concepts for the target product list, chose the priority items for a proof of concept, and evaluated robot arms, conveyor and scanning technology, cell layouts, cameras, and ways to remove secondary packaging. We pitched the program to sales leadership and secured funding for a 16-month development phase. We then built a proof-of-concept cell in our San Francisco lab, and after a successful demo the program was approved to build a cell at an Ocado fulfillment center in London.`,
        video: { src: 'Ocado_Decant_Picking.mp4', poster: 'Ocado_Decant_Picking_poster.jpg', caption: 'The robot picking shrink-wrapped and boxed cases from a pallet into totes.' }
      },
      {
        heading: 'Camera System',
        body: `The robot perceives its workspace with three RGB-D cameras plus video cameras for monitoring. For a Q4 2023 leadership demo I owned all of the vision hardware: I ran the meetings that settled how many cameras we needed and where, then designed and 3D printed the mounts, routed the cabling, and redesigned the ChArUco calibration mount.\n\nIn 2024 I led a four-month evaluation to find a successor depth camera. I built a repeatable test process covering depth accuracy and noise (Z accuracy and RMSE), point-cloud quality, calibration sensitivity, RGB image quality, SDK behavior, and a Lambertian staircase in a tote, and ran it on eight cameras across many packaging types, writing scripts to score each point cloud. The team adopted the camera I recommended, improving depth accuracy and grasping and helping raise pick-and-place accuracy from 75% to 98%. Afterward I was consulted on depth cameras by Ocado's on-grid picking, emerging technologies, and robotics research teams, and by 6 River Systems for its next-generation AMR.`,
        video: { src: 'Ocado_Camera_Work.mp4', poster: 'Ocado_Camera_Work_poster.jpg', caption: 'Benchmarking depth cameras for the perception system.' }
      },
      {
        heading: 'Hardware Design',
        photo: 'depal.jpg',
        body: `I was one of three engineers who designed, prototyped, tested, and assembled the next-generation end-effector, which picks a single case up to 80 lb or several cases at once. It combines vacuum cups, pressure sensors, passive flow valves, a compressed-air vacuum pump, an electronically controlled valve, and a manifold, mounted to the robot flange with machined aluminum parts and carrying a ChArUco board so the cameras can calibrate to the arm.\n\nTo anchor a FANUC M-710iC arm and its pedestal to the lab's concrete floor, I calculated the forces and moments on the base during an emergency stop, compared anchor sizes and embedment depths, and selected anchors and adhesive for a safety factor of at least 2 in both shear and tension, then verified the design with FEA.`
      },
      {
        heading: 'Lab Build',
        youtube: { id: 'tp9GIMPB2rA', title: "Ocado CFC fly-through", start: 38, caption: "Ocado's own fly-through of one of its Customer Fulfilment Centres. The depalletizing robot appears from 0:38 to 0:46; the video starts there." },
        body: `In 2024 I co-led a redesign of our San Francisco lab that fit a new depalletizing test cell alongside the existing robotic cells, comparing layouts on cost, timeline, and electrical changes and matching the arm, pallet, and tote positions of the production cell. I then led the hardware side of bringing that cell up: I broke the work into Jira tickets, coordinated daily testing with the software lead, and handled procurement, rigging and electrical work, anchoring the pedestal and fencing, wiring the safety systems and gripper peripherals, and installing the cameras and dress pack.\n\nTogether this gave me a complete view of taking a robotic system from feasibility study through lab build to its first deployment in Q4 2024.`
      }
    ],
    pressLinks: []
  },
  'neato': {
    company: 'Neato Robotics',
    role: 'Jr. Mechanical Engineer – Product Design',
    dates: 'Aug. 2020 – Sept. 2022',
    location: 'San Jose, CA',
    tagline: 'Designing consumer robotics products from concept through injection molded production.',
    heroImage: 'Nexaro_NR1500.jpg',
    highlights: [{"heading": "Highlights", "items": ["Designed Neato's first dual vacuum/mopping robotic system and its charging base station.", "Designed, prototyped, and tested the drivetrain, counterbalance, chassis, and dustbin for Neato's first commercial robotic vacuum, the Nexaro NR1500, later brought to production by Vorwerk.", "Redesigned a robotic vacuum drivetrain, improving motor efficiency and reducing noise by 30%.", "Managed Neato's additive manufacturing operations, cutting design iteration time by 75% and saving $20,000 a year in vendor costs.", "Designed new injection-molded brush and filter technologies (pet brush, fragrance dustbin filter), working with overseas tooling suppliers on DFM, tooling design, and first article inspection through public launch; added 7 SKUs to the product line with 10,000+ parts manufactured.", "Started and led Neato's emerging-technologies R&D program, developing dust sensing that used accelerometer and gyroscope data to adjust suction automatically, released to customers in a software update."]}],
    sections: [
      {
        heading: 'Commercial Cleaning Robot',
        body: `At Neato I was a mechanical design engineer on the company's first commercial (non-consumer) robotic vacuum — a product that ultimately shipped as the Nexaro NR1500 under Vorwerk after Neato dissolved. I designed, prototyped, and tested components including the dustbin, filter assemblies, drivetrains, motor mounts, wire routing, and LiDAR covers through prototyping and EVT testing.`,
        youtube: { id: 'LWIssz1nc58', title: 'Nexaro NR1500 commercial cleaning robot', poster: 'web/Nexaro_NR1500.jpg' }
      },
      {
        heading: 'Plastic Part Design & Manufacturing',
        body: `A major focus of my time at Neato was developing injection-molded plastic components. I used Creo to design parts for manufacturability from the start — working directly with our overseas tooling partners to optimize gate locations, draft angles, and wall thicknesses. I created full GD&T drawing packages, ran tolerance stack analyses, and iterated on prototype tooling to hit functional requirements before production release.\n\nI was the lead designer on Neato's next-generation drivetrain modules and dustbin/filter assemblies — components that shipped in consumer products sold worldwide.`
      }
    ],
    pressLinks: []
  },
  'kohler': {
    company: 'Kohler Company',
    role: 'Mechanical Engineering Intern',
    dates: 'Summer 2019',
    location: 'Kohler, WI',
    tagline: 'Designing Kohler\'s first back-of-bath spout diverter from concept to prototype.',
    heroImage: 'Kohler_Bath_Spout.png',
    highlights: [{"heading": "Highlights", "items": ["Designed Kohler's first back-of-the-bath spout diverter, from benchmarking existing diverters through a SolidWorks model and Carbon 3D-printed prototypes.", "Reduced water leakage with a redesigned o-ring interface, improved laminar flow aesthetics, and lowered manufacturing cost."]}],
    sections: [
      {
        heading: 'The Project',
        body: `As a product design engineering intern at Kohler I was tasked with designing an entirely new diverter mechanism for back-of-bath spouts — a first for the company. I benchmarked existing market solutions, identified failure modes and aesthetic limitations, and developed a new design in SolidWorks that addressed all of them.\n\nMy design improved laminar flow aesthetics, reduced leakage through a redesigned o-ring interface, and lowered per-unit manufacturing cost. I prototyped using Kohler's Carbon 3D printing facility and iterated through multiple rounds of functional testing before presenting the final design to the product team.`
      }
    ],
    pressLinks: []
  }
};

// Smaller WebP copies, made from the originals by build.mjs. 800 px for cards,
// 1600 px for galleries, 240 px for thumbnails. Full-screen views use the original.
const sized = (f, w) => `img/${f.replace(/\.[^.]+$/, '')}-${w}.webp`;
const thumbOf = f => 'thumbs/' + f.replace(/\.[^.]+$/, '.jpg');
const aboutCategories = {
  Hiking:   { photos: ['Hiking_1.JPG','Hiking_2.JPG','Hiking_3.JPG','Hiking_4.JPG','Hiking_5.jpeg'], desc: 'Exploring trails across California and beyond.' },
  Skiing:   { photos: ['Skiing_1.jpg','Skiing_2.JPG','Skiing_3.jpg','Skiing_4.JPG'], desc: 'Chasing powder from Tahoe to the Alps.' },
  Travel:   { photos: ['Travel_1.jpg','Travel_2.jpg','Travel_3.jpg','Travel_4.jpg','Travel_5.jpg'], desc: 'Finding inspiration everywhere.' },
  Robotics: { photos: ['Robotics_4.jpg','Robotics_1.jpg','Robotics_2.jpg','Robotics_3.jpg'], desc: 'The obsession that started it all.' },
};

// ─── DATA ────────────────────────────────────────────────────
const portfolioItems = [
    { slug:'multiply-labs-consumables', featured:true, career:'multiply-labs', results:["Lead consumables designer for robotic automation of the Rotea cell-therapy instrument: the cartridge, consumable and hardware interface that let a robotic arm run it autonomously, end to end", "Led the pharmaceutical-grade (GMP) bag cartridge through Alpha, Beta and Gamma revisions, improving reliability and robotic pick-and-place success while cutting customer assembly time from 15 minutes to 2", "Redesigned a peristaltic pumping cartridge attachment as an injection-molded part, from $100 to $4.00 per use (~96% lower)", "Designed injection-molded single-use and reusable consumables built for GMP manufacturing"],
       image:'Multiply_Labs_Rotea.jpg', title:'Rotea & GMP Bag Cartridges', company:'Multiply Labs',
      images:['Multiply_Labs_Rotea.jpg','Multiply_Labs_1.jpg'],
      shortDescription:'Injection-molded consumables and cartridges that let robots run cell-therapy instruments',
      longDescription:"Cell-therapy instruments were designed for human hands. At Multiply Labs I design the injection-molded consumables, cartridges and hardware interfaces that let a robotic arm load, run and unload them inside a closed, GMP-ready cluster.\n\nI'm the lead consumables designer for robotic automation of the Rotea cell-processing instrument, and I led the company's GMP bag cartridge through its Alpha, Beta and Gamma revisions, improving reliability, pick-and-place success and manufacturability while cutting customer assembly time from 15 minutes to 2. I also replaced a purchased pump cassette with an injection-molded design, taking it from $100 to $4.00 per use." ,
      caseStudy:{ title:'Replacing a $100 purchased part with a $4 molded one', steps:[
        ['The problem', "The bag cartridge's pumping attachment used an off-the-shelf peristaltic pump cassette. At about $100 per use, it was overpriced for what we needed it to do."],
        ['The decision', "I started by benchmarking competing pump cassettes. That changed the question from which one to buy to whether we needed to buy one at all. We didn't: an injection-molded peristaltic pump design of our own could do the job."],
        ['The hard part', 'The new part had to be backward compatible with an existing design that already had proven cell-pumping results. A cheaper part was only useful if it could stand in for the original.'],
        ['The result', 'After more than 10 design iterations, the cost went from $100 to $4.00 per use, about 96% lower, with simpler assembly.'],
      ] } },
    { slug:'multiply-labs-cell-therapy-cluster', featured:true, career:'multiply-labs', results:["Built and deployed Multiply Labs' first customer robotic cell-therapy manufacturing system, for Legend Biotech", "Led the company's largest customer pilot to date: 6 batches a day, 20 hours a day, for 12 continuous days at a 100% batch success rate", "Owned the pilot's full consumables and hardware stack: cartridge manufacturing, robot builds, cluster upgrades and hardware testing", "Designed the calibration and leveling jigs used to bring up and calibrate 4 robotic clusters", "Support consumables and hardware for cluster deployments and daily operation at 3 large cell-therapy customers"],
       image:'Multiply_Labs_Cluster_Exterior.jpg', title:'Customer Deployments & Pilots', company:'Multiply Labs',
      images:['Multiply_Labs_Cluster_Exterior.jpg','Multiply_Labs_Robot_Arm.jpg','Multiply_Labs_Cluster_Floor.jpg'],
      shortDescription:'Bringing up robotic cell-therapy clusters at customer sites and running pilots',
      longDescription:"Multiply Labs' robotic clusters manufacture cell therapies end to end inside a closed, sterile environment. Beyond designing consumables, I help bring those clusters up and keep them running for customers.\n\nI built and deployed the company's first customer system, for Legend Biotech, and led its largest customer pilot to date: 6 batches a day, 20 hours a day, for 12 continuous days at a 100% batch success rate. For that pilot I owned the full consumables and hardware stack, from cartridge manufacturing and robot builds to cluster upgrades and testing. I also designed the calibration and leveling jigs used to bring up 4 clusters, and today I support consumables and hardware for deployments at 3 large cell-therapy customers." },
    { slug:'ocado-depalletizing-robot', featured:true, career:'ocado', results:["Core mechanical designer of Ocado's first AI-driven depalletizing and palletizing system, from design through a proof-of-concept deployment at an Ocado fulfillment center", "Pick-and-place accuracy raised from 75% to 98%, about 30% more successful picks per hour", "Co-designed an electromechanical end-effector capable of handling cases up to 80 lb across a wider range of grocery items", "Led hardware design and integration of a traveling trade-show version of the cell, integrated with 6 River Systems' pallet AMR", "San Francisco proof-of-concept test cell that led to funding approval for the program", "Load calculations and structural FEA to anchor a 1,250 lb robot arm and pedestal to concrete"],
       image:'Ocado_Robot_Picking.jpg', title:'Depalletizing & Palletizing Robot', company:'Ocado Technology',
      images:['Ocado_Robot_Picking.jpg','Ocado_SF_Lab_Cell.jpg','Ocado_SF_Lab_Overhead.jpg','Ocado_CFC_Depal_1.jpg','Ocado_CFC_Depal_2.jpg'],
      captions:['Built in our San Francisco lab: the test cell picking cases into totes','Built in our San Francisco lab: the new test cell and its control cart','Built in our San Francisco lab: the new test cell from above',"Deployed at an Ocado Customer Fulfilment Centre (frame from Ocado's fly-through video)","Deployed at an Ocado Customer Fulfilment Centre (frame from Ocado's fly-through video)"],
      shortDescription:'Autonomous robot for the first and last operations in a warehouse: unloading inbound pallets and building outbound ones',
      longDescription:"Depalletizing and palletizing are the first and last operations in a warehouse: unloading the pallets that arrive and building the pallets that leave. At Ocado Technology I was one of four mechanical engineers on the team that developed Ocado's first AI-driven case-handling robot for this work.\n\nI led the camera hardware, from the vision setup for our 2023 leadership demo through a four-month evaluation that chose the system's next depth camera. I also co-designed the 80 lb end-effector, ran the analysis to anchor the arm and pedestal to the floor, and led the hardware bring-up of a new test cell in our San Francisco lab, working closely with the software, QA, and mechatronics teams. After a successful demo, the program was approved to build a cell at an Ocado fulfillment center in London, which launched as a proof of concept in Q4 2024.",
      videos:[
        { youtube: { id: 'tp9GIMPB2rA', title: "Ocado CFC fly-through", start: 38, caption: "Ocado's own fly-through of one of its Customer Fulfilment Centres. The depalletizing robot appears from 0:38 to 0:46; the video starts there." } },
        { src:'Ocado_Decant_Picking.mp4', poster:'Ocado_Decant_Picking_poster.jpg', caption:'The robot picking shrink-wrapped and boxed cases from a pallet into totes.' },
        { src:'Ocado_Camera_Work.mp4', poster:'Ocado_Camera_Work_poster.jpg', caption:'Benchmarking depth cameras for the perception system.' }
      ] },
    { slug:'depth-camera-system', featured:false, career:'ocado', results:["Robotic pick-and-place accuracy raised from 75% to 98%", "About 30% more successful picks per hour", "Over 300 units per hour for bulky items", "Became camera technology consultant for several Ocado teams"],
       image:'Camera_PC.png', title:'High-Resolution Camera System', company:'Ocado Technology',
      images:['Camera_PC.png','Camera_PC_2.jpg','Camera_PC_3.jpg','Camera_PC_4.png'],
      shortDescription:'Depth/RGB camera testing for robotic computer vision applications',
      longDescription:"RGB/Depth cameras are crucial for enabling ML models to segment and measure depth of items. I developed a KPI testing process to evaluate and integrate the best depth/RGB camera available. Improved depth accuracy boosted grasping and pick speed, reaching over 300 UPH for bulky items. This led to my role as camera technology consultant for several teams including Ocado's on-grid robotic pick and emerging technology teams." },
    { slug:'kindred-sort-camera-mount', featured:false, career:'ocado', results:["Now integral to the Sort system, which has sorted over 750 million items across retail warehouses"],
       image:'Kindred_Sort_Camera.jpg', title:'Kindred Sort Camera Mount', company:'Ocado Technology',
      images:['Kindred_Sort_Camera.jpg','Kindred_Sort_Camera_2.jpg','Kindred_Sort_Camera_3.jpg','Kindred_Sort_Camera_Installed.jpg','Kindred_Sort_Camera_Parts.jpg'],
      shortDescription:'Sheet metal camera mount for Sort robots — sustaining engineering',
      longDescription:"I designed a robust camera mount for Kindred AI's (now Ocado Technology) Sort robot, engineered to withstand the forces exerted by a robotic arm without compromising the underneath depth camera. Fabricated from durable sheet metal, the mount is securely bolted to the robot's housing. This camera mount is now integral to the Sort system, which has successfully sorted over 750 million items across retail warehouses." },
    { slug:'nexaro-nr1500', featured:false, career:'neato', results:["Part of the small team that designed Neato's first commercial robotic vacuum from concept", "Designed, prototyped and tested the drivetrain, counterbalance, chassis and dustbin", "Supported the robot through its first EVT phase", "Later brought to production by Vorwerk, which now sells it as the Nexaro NR1500"],
       image:'Nexaro_NR1500.jpg', title:'Nexaro NR1500 Cleaning Robot', company:'Neato Robotics',
      images:['Nexaro_NR1500.jpg','Nexaro_2.jpg','Nexaro_3.jpg','Nexaro_4.jpg','Nexaro_7.jpg'],
      shortDescription:"Neato's first autonomous commercial cleaning robot",
      longDescription:"At Neato, I was a key mechanical design engineer on the company's first commercial robotic vacuum from concept through the first EVT phase. I designed, prototyped, and tested 3D printed parts for the robot's dustbin, filter, drivetrains, motors, wire layouts, and LiDAR covers. After Neato dissolved, the project was transferred to Vorwerk and now operates as 'Nexaro'." },
    { slug:'neato-mopping-robot', featured:true, career:'neato', results:["Designed Neato's first dual vacuum/mopping robotic system", "Designed its charging base station"],
       image:'Mopping_Robot.jpg', title:'Advanced Mopping Robot', company:'Neato Robotics',
      images:['Mopping_Robot.jpg','Mopping_Robot_4.jpg','Mopping_Robot_2.jpg'],
      shortDescription:"Neato's first autonomous mopping robot",
      longDescription:"At Neato, I redesigned a self-extraction cleaning center to create a more intuitive, accessible system. My solution introduced a pivoting cover for hands-free filter bag access, along with a spring-damped mechanism and leak-proof seal. I also integrated a touchscreen interface and accessory storage to boost customer satisfaction." },
    { slug:'neato-vorwerk-robot-vacuums', featured:false, career:'neato', results:["Design improvements to Neato's flagship D8, D9 and D10 robot vacuums", "Design work on Vorwerk's VR7 robot vacuum", "Drivetrain redesign: 30% quieter, with higher motor efficiency (lower current at the same wheel speed and load)", "New injection-molded brush and filter technologies (pet brush, fragrance dustbin filter), taken through DFM, tooling and first article inspection with overseas suppliers: 7 new SKUs and 10,000+ parts manufactured"],
       image:'Neato_Parts.jpg', title:'Neato & Vorwerk Robot Vacuums', company:'Neato Robotics',
      images:['Neato_Parts.jpg','Neato_Filter.jpg','Neato_Drivetrain.jpg'],
      shortDescription:'Design improvements to Neato\'s flagship D8–D10 robots and Vorwerk\'s VR7, plus new brushes, filters and a redesigned drivetrain',
      longDescription:"At Neato, I worked on design improvements across the product line: Neato's flagship D8, D9 and D10 robot vacuums, Vorwerk's VR7, and accessories including new brush technologies, new filter accessories and a redesigned drivetrain.\n\nI specialized in plastic part design. I used Creo to design prototypes, 3D printing to verify functionality, and GD&T and injection molding fundamentals for manufacturing. I collaborated with our overseas manufacturing team to optimize injection molding tool designs, created GD&T drawings, conducted tolerance analyses, and ensured efficient assembly for robotic applications." },
    { slug:'kohler-bath-spout-diverter', featured:false, career:'kohler', results:["Designed Kohler's first back-of-the-bath spout diverter", "Reduced water leakage with a redesigned o-ring interface", "Improved laminar flow aesthetics and lowered manufacturing cost"],
       image:'Kohler_Bath_Spout.png', title:'Kohler Bathroom Fixtures', company:'Kohler',
      images:['Kohler_Work.jpg','Kohler_Bath_Spout.png','Kohler_Bath_Spout_2.jpg','Kohler_Pres.jpg','Kohler_Pres_2.jpg'],
      shortDescription:"Kohler's first back-of-the-bath spout diverter, from benchmarking to 3D-printed prototypes",
      longDescription:"As a product design engineering intern at Kohler, I designed the company's first back-of-the bath spout diverter. I benchmarked existing diverters, created a 3D model in SolidWorks, and iterated through Carbon 3D printing prototypes. My design improved laminar flow aesthetics, reduced leakages with a new o-ring design, and lowered manufacturing costs." },
];

const experiences = [
    { company:'Multiply Labs', title:'Senior Robotics Hardware Engineer – Consumables R&D', location:'San Francisco, CA', dates:'Dec. 2024 – Present', isNew:true, pageKey:'multiply-labs',
      description:"Lead consumables designer for robotic automation of the Rotea cell-therapy instrument and Multiply Labs' GMP bag cartridge. Led the company's largest customer pilot to date (100% batch success over 12 continuous days) and cut a pumping cartridge attachment from $100 to $4.00 per use. Partnered with ThermoFisher, Nvidia, AstraZeneca, and Legend Biotech." },
    { company:'Ocado Technology', title:'Mechanical Engineer II – Robotics Product Development', location:'San Francisco, CA', dates:'Sept. 2022 – Dec. 2024', pageKey:'ocado',
      description:"Core mechanical designer of Ocado's first AI-driven robotic depalletizing and palletizing system, from design through a proof-of-concept deployment at an Ocado fulfillment center. Raised pick-and-place accuracy from 75% to 98% through camera selection and integration, about 30% more successful picks per hour, and co-designed an end-effector that handles cases up to 80 lb." },
    { company:'Neato Robotics', title:'Jr. Mechanical Engineer – Product Design', location:'San Jose, CA', dates:'Aug. 2020 – Sept. 2022', pageKey:'neato',
      description:"Designed Neato's first dual vacuum/mopping system and its charging base, and made design improvements to Neato's flagship D8–D10 robots and Vorwerk's VR7. Developed new brush and filter accessories, redesigned a drivetrain to cut noise 30% and improve motor efficiency, and led the emerging technologies R&D program." },
    { company:'Kohler Company', title:'Mechanical Engineering Intern', location:'Kohler, WI', dates:'Summer 2019', pageKey:'kohler',
      description:"Designed Kohler's first back-of-the-bath spout diverter. Reduced water leakage, improved laminar flow aesthetics, and lowered manufacturing costs through innovative prototyping with Carbon 3D printing." },
];


const SKILL_GROUPS = [
  ["CAD & Analysis",["Onshape", "SolidWorks", "Creo", "GD&T", "FEA", "Tolerance Analysis"]],
  ["Design for Manufacturing",["Injection-Molded Part Design", "DFM&A", "Tooling Design", "First Article Inspection (FAI)", "Root Cause Analysis (RCA)"]],
  ["Prototyping",["Additive Manufacturing", "Machining (Milling)", "Sheet Metal", "Laser Cutting"]],
  ["Project Management",["Arena PLM", "BOMs", "Vendor Management", "Jira", "Confluence"]],
];
const CORE_SKILLS = ['Injection-Molded Part Design', 'DFM&A', 'GD&T', 'Tolerance Analysis', 'Onshape', 'SolidWorks', 'Creo', 'Machining', 'Additive Manufacturing', 'Sheet Metal'];
const EDU = [
  ['Education', 'B.S. Mechanical Engineering', 'Miami University · Oxford, OH · 2020'],
  ['Certification', 'GD&T Certification', '2-B Quality · ASME Y14.5-2009'],
];
const STATS = [
  ['6+ years','Robotics hardware design'],
  ['3 robotic systems in the field','Pharmaceutical · Warehouse · Home'],
]
// Career timeline (home page, under the headline stats). Add a new year by adding an entry.
// Each entry: what happened (bold), where and when, and a tag for the kind of event.
const TIMELINE = [
  { year: '2019', items: [
    { kind: 'Internship', logo: 'logos/kohler.png', logoAlt: 'Kohler', title: 'Mechanical Engineering Intern', sub: 'Kohler · Summer 2019', page: 'kohler' } ] },
  { year: '2020', items: [
    { kind: 'New role', logo: 'logos/neato.png', logoAlt: 'Neato Robotics', title: 'Jr. Mechanical Engineer', sub: 'Neato Robotics · Aug. 2020', page: 'neato' } ] },
  { year: '2022', items: [
    { kind: 'New role', logo: 'logos/ocado.png', logoAlt: 'Ocado Technology', title: 'Mechanical Engineer II', sub: 'Ocado Technology (formerly Kindred AI) · Sept. 2022', page: 'ocado' } ] },
  { year: '2024', items: [
    { kind: 'New role', logo: 'logos/multiply-labs.png', logoAlt: 'Multiply Labs', title: 'Advanced Robotics Hardware Engineer', sub: 'Multiply Labs · Dec. 2024', page: 'multiply-labs' } ] },
  { year: '2026', now: true, items: [
    { kind: 'Promotion', title: 'Senior Robotics Hardware Engineer', sub: 'Multiply Labs · May 2026', page: 'multiply-labs' } ] },
];

// Contact email is not stored in the code. The build fills it in from the
// CONTACT_EMAIL environment variable (on GitHub: Settings → Secrets and variables
// → Actions → Variables). Without it, the email links are simply left out.
const CONTACT_EMAIL = process.env.CONTACT_EMAIL || '';

const RESUME = "resume.pdf";
const PRESS = [
  ['AstraZeneca','https://www.businesswire.com/news/home/20260127453159/en/Multiply-Labs-Announces-New-Collaboration-to-Automate-Cell-Therapy-Manufacturing-with-Robotics'],
  ['Legend Biotech','https://www.businesswire.com/news/home/20240924666477/en/Multiply-Labs-Announces-a-Collaboration-on-Automating-Cell-Therapy-Manufacturing-with-Legend-Biotech'],
  ['Nvidia','https://blogs.nvidia.com/blog/multiply-labs-isaac-omniverse/'],
  ['Team Spotlight','https://www.linkedin.com/posts/engineeringexcellence-robotics-biomanufacturing-ugcPost-7344144321194901504-s3Ux'],
];
const PHOTO_SLOTS = {
  'multiply-labs':['Multiply_Labs_Cluster_Floor.jpg','Multiply_Labs_Robot_Arm.jpg','Multiply_Labs_1.jpg','Multiply_Labs_4.jpg'],
  'ocado':['depal.jpg','Camera_PC_2.jpg','Camera_PC_3.jpg'],
  'neato':['Nexaro_NR1500.jpg','Mopping_Robot.jpg','Neato_Parts.jpg'],
  'kohler':['Kohler_Work.jpg','Kohler_Bath_Spout.png','Kohler_Pres.jpg'],
};

// ─── HELPERS ───────────────────────────────────────────────
const FadeUp = ({ children, delay = 0 }) => {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add('visible'); obs.disconnect(); } }, { threshold: .08 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return <div ref={ref} className="fade-up" style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
};

const Img = ({ src, alt, eager, ...rest }) =>
  <img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" {...rest} />;

// Escape to close, page scroll lock, and focus in / focus restore
const useOverlay = (onClose, ref) => {
  useEffect(() => {
    if (!onClose) return;
    const onKey = e => { if (e.key === 'Escape' && !document.querySelector('.dropdown.open, .mobile-menu')) onClose(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);
  useEffect(() => {
    const prev = document.body.style.overflow;
    const opener = document.activeElement;
    document.body.style.overflow = 'hidden';
    if (ref && ref.current) ref.current.focus({ preventScroll: true });
    return () => {
      document.body.style.overflow = prev;
      if (opener && opener.focus && document.contains(opener)) opener.focus({ preventScroll: true });
    };
  }, []);
};

// Renders and diagrams (white or transparent corners) are shown whole instead of cropped.
const fitCache = {};
const looksLikeRender = img => {
  try {
    const c = document.createElement('canvas'); c.width = c.height = 16;
    const x = c.getContext('2d', { willReadFrequently: true });
    x.drawImage(img, 0, 0, 16, 16);
    const d = x.getImageData(0, 0, 16, 16).data;
    return [0, 15, 240, 255].every(p => {
      const k = p * 4;
      return d[k + 3] < 20 || (d[k] > 232 && d[k + 1] > 232 && d[k + 2] > 232);
    });
  } catch (err) { return false; }
};
const SmartImg = ({ src, className = '', ...rest }) => {
  const ref = useRef(null);
  const [render, setRender] = useState(!!fitCache[src]);
  const check = () => {
    const img = ref.current;
    if (!img || !img.naturalWidth) return;
    if (fitCache[src] === undefined) fitCache[src] = looksLikeRender(img);
    setRender(fitCache[src]);
  };
  useEffect(() => { if (ref.current && ref.current.complete) check(); }, [src]);
  return <Img {...rest} ref={ref} src={src} onLoad={check} className={(className + (render ? ' fit-contain' : '')).trim()} />;
};

// Left/right swipe on touch screens
const useSwipe = go => {
  const start = useRef(null);
  return {
    onTouchStart: e => { start.current = e.touches[0].clientX; },
    onTouchEnd: e => {
      if (start.current == null) return;
      const dx = e.changedTouches[0].clientX - start.current;
      start.current = null;
      if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
    },
  };
};

// Left/right arrow keys while active
const useArrowKeys = (go, active = true) => {
  useEffect(() => {
    if (!active) return;
    const onKey = e => {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [active]);
};

const GalleryNav = ({ i, n, go }) => n > 1 && (
  <>
    <button className="gal-nav prev" aria-label="Previous photo" onClick={e => { e.stopPropagation(); go(-1); }}>‹</button>
    <button className="gal-nav next" aria-label="Next photo" onClick={e => { e.stopPropagation(); go(1); }}>›</button>
    <span className="gal-count" aria-live="polite">{i + 1} / {n}</span>
  </>
);

// Full-screen viewer. onClose receives the photo index it was closed on.
const Lightbox = ({ images, start = 0, onClose, title, caption, thumbs }) => {
  const ref = useRef(null);
  const [i, setI] = useState(Math.max(0, start));
  const idx = useRef(i); idx.current = i;
  const n = images.length;
  const go = d => setI(x => (x + d + n) % n);
  const close = () => onClose(idx.current);
  useOverlay(close, ref);
  useArrowKeys(go, n > 1);
  useEffect(() => {
    if (n < 2) return;
    [1, -1].forEach(d => { const im = new Image(); im.src = images[(i + d + n) % n]; });
  }, [i]);
  useEffect(() => {
    const t = ref.current && ref.current.querySelector('.lb-thumb.on');
    if (t) t.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
  }, [i]);
  const swipe = useSwipe(n > 1 ? go : () => {});
  return (
    <div ref={ref} tabIndex={-1} className={'modal-overlay lb' + (thumbs ? ' lb-rich' : '')} role="dialog" aria-modal="true" aria-label={title ? `${title} photos` : 'Image viewer'}
         style={{ zIndex: 1300 }} onClick={close} {...swipe}>
      {title && (
        <div className="lb-head" onClick={e => e.stopPropagation()}>
          <b>{title}</b>{caption && <span>{caption}</span>}
        </div>
      )}
      <img key={images[i]} className={'lb-img' + (n > 1 ? ' lb-next' : '')} src={images[i]} alt={title ? `${title}, photo ${i + 1} of ${n}` : ''} onClick={e => { e.stopPropagation(); if (n > 1) go(1); }} />
      <button className="lb-close" onClick={close} aria-label="Close image">×</button>
      <GalleryNav i={i} n={n} go={go} />
      {thumbs && n > 1 && (
        <div className="lb-thumbs" onClick={e => e.stopPropagation()} role="group" aria-label="Choose a photo">
          {thumbs.map((t, k) => (
            <button key={t} className={'lb-thumb' + (k === i ? ' on' : '')} onClick={() => setI(k)} aria-label={`Photo ${k + 1}`} aria-current={k === i}>
              <img src={t} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

// Clickable photo that hides itself if the file is missing
const Photo = ({ src, alt, onOpen, style }) => {
  const [bad, setBad] = useState(false);
  if (bad) return null;
  return (
    <button className="tile" style={style} onClick={() => onOpen(src)} aria-label={`Enlarge: ${alt}`}>
      <SmartImg src={sized(src, 1600)} alt={alt} onError={() => setBad(true)} />
    </button>
  );
};

// ─── NAV (shared by home + career pages) ───────────────────
const careerHref = key => `experience/${key}/`;
// Scrolls to a section if this page has it, otherwise goes to it on the home page
const goToSection = id => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
  else window.location.href = './#' + id;
};
const Nav = ({ homeHref = './', page = 'home' }) => {
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(false);
  const go = id => { setMenu(false); goToSection(id); };
  useEffect(() => {
    if (!menu) return;
    const onKey = e => { if (e.key === 'Escape') setMenu(false); };
    const onResize = () => { if (window.innerWidth > 900) setMenu(false); };
    document.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => { document.removeEventListener('keydown', onKey); window.removeEventListener('resize', onResize); };
  }, [menu]);
  useEffect(() => {
    if (!open) return;
    const onKey = e => { if (e.key === 'Escape') setOpen(false); };
    const onClick = e => { if (!e.target.closest('.dropdown')) setOpen(false); };
    document.addEventListener('keydown', onKey);
    document.addEventListener('click', onClick);
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('click', onClick); };
  }, [open]);
  return (
    <header className="site-header">
      <nav className="nav" aria-label="Main">
        <a href={homeHref} className="logo" aria-label="William Nuveen, home">W<span>N</span></a>
        <div className="nav-links">
          <a href={homeHref} className="nav-link hide-sm">Home</a>
          <div className={'dropdown' + (open ? ' open' : '')} onMouseLeave={() => setOpen(false)}>
            <button className="dropdown-trigger" aria-haspopup="true" aria-expanded={open} onClick={() => setOpen(o => !o)}>
              Experience
              <svg className="chevron" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M2 4l4 4 4-4"/></svg>
            </button>
            <div className="dropdown-menu"><div className="dropdown-menu-inner">
              {Object.entries(careerPages).map(([key, c], i) => (
                <a key={key} className={'dropdown-item' + (i === 0 ? ' featured' : '')} href={careerHref(key)}>
                  {i === 0 ? '✦ ' : ''}{c.company}
                </a>
              ))}
            </div></div>
          </div>
          <a className="nav-link" href="projects/" aria-current={page === 'projects' ? 'page' : undefined}>Projects</a>
          <a className="nav-link hide-sm" href="play/" aria-current={page === 'play' ? 'page' : undefined}>Play</a>
          <a className="nav-link hide-sm" href="resume.html" aria-current={page === 'resume' ? 'page' : undefined}>Résumé</a>
          <button className="nav-link nav-cta" onClick={() => goToSection('contact')}>Contact</button>
        </div>
        <button className="menu-btn" aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu} aria-controls="mobile-menu" onClick={() => setMenu(m => !m)}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            {menu ? <path d="M6 6l12 12M18 6L6 18"/> : <path d="M4 7h16M4 12h16M4 17h16"/>}
          </svg>
        </button>
      </nav>
      {menu && (
        <div className="mobile-menu" id="mobile-menu">
          <a className="mm-item" href={homeHref} onClick={() => setMenu(false)}>Home</a>
          <div className="mm-group">Experience</div>
          {Object.entries(careerPages).map(([key, c]) => (
            <a key={key} className="mm-item mm-sub" href={careerHref(key)}>{c.company}</a>
          ))}
          <a className="mm-item" href="projects/">Projects</a>
          <a className="mm-item" href="play/">Play</a>
          <a className="mm-item" href="resume.html">Résumé</a>
          <button className="mm-item mm-cta" onClick={() => go('contact')}>Contact</button>
        </div>
      )}
    </header>
  );
};

// ─── PROJECT CARD AND GALLERY ──────────────────────────────
const projectHref = p => `projects/${p.slug}/`;
const ProjectCard = ({ p }) => (
  <a className="pcard" href={projectHref(p)}>
    <div className="pcard-img"><SmartImg src={sized(p.image, 800)} alt="" /></div>
    <div className="pcard-body">
      <div className="card-company">{p.company}</div>
      <h3 className="card-title">{p.title}</h3>
      <p className="card-sub">{p.shortDescription}</p>
      <span className="card-more" aria-hidden="true">View project →</span>
    </div>
  </a>
);

// ── Hero: a set of engineering drawing sheets you can flip through ──
const SHEETS = [
  { img: 'web/Multiply_Labs_Rotea.jpg', title: 'Rotea cartridge interface', co: 'Multiply Labs', dwg: 'WN-101', slug: 'multiply-labs-consumables', pos: '50% 50%' },
  { img: 'web/Multiply_Labs_Cluster_Exterior.jpg', title: 'Cell-therapy cluster', co: 'Multiply Labs', dwg: 'WN-102', slug: 'multiply-labs-cell-therapy-cluster', pos: '50% 50%' },
  { img: 'web/Ocado_CFC_Depal.jpg', title: 'Depalletizing robot', co: 'Ocado Technology', dwg: 'WN-103', slug: 'ocado-depalletizing-robot', pos: '50% 50%' },
  { img: 'web/Mopping_Robot.jpg', title: 'Mopping robot', co: 'Neato Robotics', dwg: 'WN-104', slug: 'neato-mopping-robot', pos: '50% 55%' },
  { img: 'web/Nexaro_NR1500.jpg', title: 'Nexaro NR1500', co: 'Neato Robotics', dwg: 'WN-105', slug: 'nexaro-nr1500', pos: '50% 50%' },
];

const HeroSheets = () => {
  const n = SHEETS.length;
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(true);
  const [paused, setPaused] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const go = (d, user = true) => { if (user) setAuto(false); setI(x => (x + d + n) % n); };
  useEffect(() => {
    if (!auto || paused) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setTimeout(() => go(1, false), 4200);
    return () => clearTimeout(t);
  }, [i, auto, paused]);
  const onMove = e => {
    if (e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    setTilt({ x: ((e.clientY - r.top) / r.height - .5) * -7, y: ((e.clientX - r.left) / r.width - .5) * 9 });
  };
  const swipe = useSwipe(d => go(d));
  const cur = SHEETS[i];
  return (
    <div className="hs" onFocus={() => setPaused(true)} onBlur={() => setPaused(false)} onMouseEnter={() => setPaused(true)} onMouseLeave={() => { setPaused(false); setTilt({ x: 0, y: 0 }); }}>
      <div className="hs-name" aria-hidden="true">William Nuveen</div>
      <button className="hs-arrow hs-prev" onClick={() => go(-1)} aria-label="Previous drawing">‹</button>
      <div className="hs-stage" onPointerMove={onMove} {...swipe}
           style={{ transform: `rotateX(${tilt.x.toFixed(2)}deg) rotateY(${tilt.y.toFixed(2)}deg)` }}>
        {SHEETS.map((s, k) => {
          const off = (k - i + n) % n;
          const cls = off === 0 ? 'top' : off === n - 1 ? 'out' : off <= 2 ? 'under u' + off : 'hidden';
          return (
            <button key={s.img} className={'hs-sheet ' + cls} onClick={() => off === 0 && go(1)}
                    tabIndex={off === 0 ? 0 : -1} aria-hidden={off !== 0}
                    aria-label={off === 0 ? `${s.title}, ${s.co}. Show next drawing` : undefined}>
              <span className="hs-frame">
                <img src={s.img} alt="" style={{ objectPosition: s.pos }} loading={k < 2 ? 'eager' : 'lazy'} />
                <span className="hs-zone hs-z1">A</span><span className="hs-zone hs-z2">B</span>
                <span className="hs-zone hs-z3">1</span><span className="hs-zone hs-z4">2</span>
              </span>
              <span className="hs-tb">
                <span className="hs-cell hs-title"><i>Title</i>{s.title}</span>
                <span className="hs-cell"><i>Dwg no.</i>{s.dwg}</span>
                <span className="hs-cell hs-client"><i>Company</i>{s.co}</span>
                <span className="hs-cell"><i>Sheet</i>{k + 1} of {n}</span>
              </span>
            </button>
          );
        })}
      </div>
      <button className="hs-arrow hs-next" onClick={() => go(1)} aria-label="Next drawing">›</button>
      <div className="hs-caption">
        <a href={`projects/${cur.slug}/`} aria-label={`View project: ${cur.title}, ${cur.co}`}>View project →</a>
      </div>
      <div className="hs-dots" role="group" aria-label="Choose a drawing">
        {SHEETS.map((s, k) => <button key={s.dwg} className={k === i ? 'on' : ''} onClick={() => { setAuto(false); setI(k); }} aria-label={`Drawing ${k + 1}: ${s.title}`} aria-current={k === i} />)}
      </div>
    </div>
  );
};

// ── Selected projects: image-led two-column grid ──
// Laid out row by row: Multiply Labs, then Ocado, then Neato
const GRID_SLUGS = ['multiply-labs-consumables', 'multiply-labs-cell-therapy-cluster', 'ocado-depalletizing-robot', 'nexaro-nr1500'];
const GRID_TAGS = {
  'multiply-labs-consumables': 'Injection-molded consumables',
  'multiply-labs-cell-therapy-cluster': 'Customer deployments',
  'ocado-depalletizing-robot': 'Warehouse robotics',
  'neato-mopping-robot': 'Consumer robotics',
  'nexaro-nr1500': 'Commercial robotics',
  'depth-camera-system': 'Vision hardware',
  'neato-vorwerk-robot-vacuums': 'Drivetrain & accessories',
};
// One-line result under each card on the home page
const GRID_RESULTS = {
  'multiply-labs-consumables': 'Customer assembly time cut from 15 minutes to 2, and a pumping part from $100 to $4 per use.',
  'multiply-labs-cell-therapy-cluster': '12-day customer pilot at 6 batches a day, with a 100% batch success rate.',
  'ocado-depalletizing-robot': 'Pick-and-place accuracy raised from 75% to 98%, handling cases up to 80 lb.',
  'nexaro-nr1500': "Drivetrain, chassis and dustbin for Neato's first commercial robotic vacuum.",
};
// Real image sizes (measured by build.mjs) so the page doesn't jump as photos load
const IMG_SIZES = process.env.IMG_SIZES || {};
const ProjectGrid = () => {
  const items = GRID_SLUGS.map(sl => portfolioItems.find(p => p.slug === sl)).filter(Boolean);
  const cols = [items.filter((_, k) => k % 2 === 0), items.filter((_, k) => k % 2 === 1)];
  return (
    <div className="mgrid">
      {cols.map((col, c) => (
        <div className="mgrid-col" key={c}>
          {col.map(p => (
            <FadeUp key={p.slug}>
              <a className="mcard" href={projectHref(p)}>
                <span className="mcard-img"><img src={sized(p.image, 800)} alt="" loading="lazy" width={(IMG_SIZES[p.image] || [])[0]} height={(IMG_SIZES[p.image] || [])[1]} /></span>
                <span className="mcard-title">{p.title}</span>
                <span className="mcard-tag">{p.company} · {GRID_TAGS[p.slug]}</span>
                {GRID_RESULTS[p.slug] && <span className="mcard-result">{GRID_RESULTS[p.slug]}</span>}
              </a>
            </FadeUp>
          ))}
        </div>
      ))}
    </div>
  );
};

const Gallery = ({ images, title, captions }) => {
  const [i, setI] = useState(0);
  const [zoom, setZoom] = useState(false);
  const n = images.length;
  const go = d => setI(x => (x + d + n) % n);
  useArrowKeys(go, !zoom && n > 1);
  const swipe = useSwipe(go);
  return (
    <div className="pp-gallery">
      <div className="pm-stage" {...swipe}>
        <button className="pm-stage-img" onClick={() => setZoom(true)} aria-label={`View photo ${i + 1} of ${n} full screen`}>
          <SmartImg key={images[i]} src={sized(images[i], 1600)} alt={(captions && captions[i]) || `${title}, photo ${i + 1}`} eager />
        </button>
        <GalleryNav i={i} n={n} go={go} />
      </div>
      {captions && captions[i] && <p className="pp-cap">{captions[i]}</p>}
      {n > 1 && (
        <div className="pm-thumbs" role="group" aria-label="Choose a photo">
          {images.map((src, j) => (
            <button key={src} className={'pm-thumb' + (j === i ? ' on' : '')} aria-label={`Photo ${j + 1}`} aria-current={j === i ? 'true' : undefined} onClick={() => setI(j)}>
              <SmartImg src={sized(src, 240)} alt="" />
            </button>
          ))}
        </div>
      )}
      {zoom && <Lightbox images={images} start={i} onClose={last => { setZoom(false); setI(last); }} />}
    </div>
  );
};

const ContactBand = () => (
  <section id="contact" className="pp-contact">
    <div className="wrap">
      <h2 className="serif">Working on something similar?</h2>
      <p>Open to consulting on product design, consumables engineering, and robotics hardware.</p>
      <div className="pp-contact-btns">
        {CONTACT_EMAIL && <a className="btn btn-gold" href={`mailto:${CONTACT_EMAIL}?subject=Consulting%20inquiry`}>Email William</a>}
        <a className="btn btn-ghost" href="https://www.linkedin.com/in/williamnuveen/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer>
    <p>© {process.env.BUILD_YEAR} William Nuveen. All rights reserved.</p>
    <div style={{ display: 'flex', gap: 20 }}>
      {CONTACT_EMAIL && <a href={`mailto:${CONTACT_EMAIL}`}>Email</a>}
      <a href="https://github.com/williamnuveen" target="_blank" rel="noopener noreferrer">GitHub</a>
      <a href="https://www.linkedin.com/in/williamnuveen/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
    </div>
  </footer>
);

// YouTube embed that loads only when clicked (keeps the page fast and avoids
// Google cookies until the visitor chooses to play).
const YouTube = ({ id, title, poster, start, caption }) => {
  const [on, setOn] = useState(false);
  return (
    <figure className="sec-video">
      <div className="yt">
      {on
        ? <iframe src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0${start ? '&start=' + start : ''}`} title={title}
                  allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
        : <button className="yt-cover" onClick={() => setOn(true)} aria-label={`Play video: ${title}`}>
            <img src={poster || `https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" />
            <span className="yt-play" aria-hidden="true"></span>
          </button>}
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
};

// ─── CAREER PAGE ───────────────────────────────────────────
// Each job has its own page at experience/<key>/
const CareerPage = ({ pageKey: key }) => {
  const [lb, setLb] = useState(null);
  const data = careerPages[key];
  const photos = PHOTO_SLOTS[key] || [];
  const projects = portfolioItems.filter(p => p.career === key);

  return (
    <div>
      <a className="skip" href={careerHref(key) + '#main'}>Skip to content</a>
      <Nav page="career" />
      <main id="main">
      <header className="pp-hero">
        <div className="wrap" style={{ maxWidth: 908 }}>
          <nav className="pp-crumbs" aria-label="Breadcrumb">
            <a href="./">Home</a><span aria-hidden="true">/</span><a href="./#timeline">Experience</a>
          </nav>
          <div className="label on-dark">{data.company}</div>
          <h1 className="serif">{data.role}</h1>
          <p>{data.tagline}</p>
          <div className="cp-meta">{data.location} · {data.dates}</div>
        </div>
      </header>
      {key === 'multiply-labs' && <>
        <MultiplyLabsSection />
        <figure className="ml-band"><img src={sized('Multiply_Labs_Cluster.jpg', 1600)} alt="William looking into a Multiply Labs robotic cell-therapy manufacturing cluster" loading="lazy" /></figure>
      </>}
      <div style={{ maxWidth: 860, margin: '0 auto', padding: '48px 24px 80px' }}>
        {data.highlights && (
          <section style={{ marginBottom: 56 }}>
            <h2 className="serif" style={{ fontWeight: 400, fontSize: '1.7rem', color: 'var(--navy)', marginBottom: 20 }}>Highlights</h2>
            {(data.featuredHighlights
              ? [{ heading: 'Highlights', items: data.featuredHighlights.map(i => data.highlights[0].items[i]) }]
              : data.highlights).map(g => (
              <div key={g.heading} style={{ marginBottom: 28 }}>
                {g.heading !== 'Highlights' && <div className="label">{g.heading}</div>}
                <ul className="hl">{g.items.map(t => <li key={t}>{t}</li>)}</ul>
              </div>
            ))}
          </section>
        )}
        {data.sections.map((sec, i) => (
          <section key={i} style={{ marginBottom: 56 }}>
            <h2 className="serif" style={{ fontWeight: 400, fontSize: '1.7rem', color: 'var(--navy)', marginBottom: 16 }}>{sec.heading}</h2>
            {sec.body.split('\n\n').map((p, j) => <p key={j} className="body" style={{ marginBottom: 16, maxWidth: '70ch' }}>{p}</p>)}
            {sec.youtube
              ? <YouTube {...sec.youtube} />
              : sec.video
              ? <figure className="sec-video">
                  <video controls playsInline preload="metadata" poster={sec.video.poster} src={sec.video.src} />
                  {sec.video.caption && <figcaption>{sec.video.caption}</figcaption>}
                </figure>
              : (sec.photo || photos[i]) && <Photo src={sec.photo || photos[i]} alt={`${data.company}, photo ${i + 1}`} onOpen={setLb} style={{ marginTop: 28, aspectRatio: '16/9' }} />}
          </section>
        ))}
        {data.pressLinks.length > 0 && (
          <div style={{ paddingTop: 40, borderTop: '1px solid rgba(0,0,0,.08)' }}>
            <div className="label">Press & links</div>
            <div className="links">
              {data.pressLinks.map(({ label, href }) => (
                <a key={label} className="btn btn-dark btn-sm" href={href} target="_blank" rel="noopener noreferrer">{label} ↗</a>
              ))}
            </div>
          </div>
        )}
      </div>
      {projects.length > 0 && (
        <section className="cp-projects" aria-labelledby="cp-projects-title">
          <div className="wrap">
            <h2 id="cp-projects-title" className="pp-h2">Projects at {data.company}</h2>
            <div className="cards">{projects.map(p => <ProjectCard key={p.slug} p={p} />)}</div>
          </div>
        </section>
      )}
      <ContactBand />
      </main>
      <Footer />
      {lb && <Lightbox images={photos} start={photos.indexOf(lb)} onClose={() => setLb(null)} />}
    </div>
  );
};

// ─── CAREER TIMELINE ───────────────────────────────────────
const Timeline = () => (
    <section id="timeline" className="tl-section" aria-labelledby="tl-title">
      <div className="wrap">
        <div className="tl-head">
          <div>
            <div className="label">Career timeline</div>
            <h2 id="tl-title" className="h2">From intern to senior engineer</h2>
          </div>
        </div>
          <ol className="tl">
            {TIMELINE.map(({ year, now, items }) => (
              <li key={year} className={'tl-col' + (now ? ' now' : '')}>
                <span className="tl-dot" aria-hidden="true"></span>
                <div className="tl-year">{year}{now && <span className="tl-now">Now</span>}</div>
                <ul className="tl-items">
                  {items.map(it => (
                    <li key={it.title} className={'tl-item k-' + it.kind.toLowerCase().replace(/ /g, '-')}>
                      {it.logo && <span className="tl-logo"><img src={it.logo} alt={`${it.logoAlt} logo`} loading="lazy" /></span>}
                      <span className="tl-kind">{it.kind}</span>
                      <b>{it.title}</b>
                      {it.sub && <span className="tl-sub">{it.sub}</span>}
                      {it.page && <a className="tl-link" href={careerHref(it.page)} aria-label={`Read more about ${it.title}, ${it.sub}`}>Read more →</a>}
                      {it.project && <a className="tl-link" href={`projects/${it.project}/`}>View project →</a>}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
      </div>
    </section>
);

// ─── SECTIONS ──────────────────────────────────────────────
const ML_PHOTOS = ['Multiply_Labs_Cluster_Exterior.jpg', 'Multiply_Labs_Robot_Arm.jpg', 'Multiply_Labs_Team_1.jpg', 'Multiply_Labs_Cluster_Floor.jpg', 'Multiply_Labs_4.jpg', 'Multiply_Labs_1.jpg'];

const MultiplyLabsSection = () => {
  const [lb, setLb] = useState(null);
  return (
    <section id="multiply-labs" className="ml">
      <div className="wrap two-col">
        <FadeUp><div>
          <div className="live"><i></i>Current role · Multiply Labs</div>
          <h2 className="serif" style={{ fontWeight: 400, fontSize: 'clamp(1.9rem,3.5vw,2.8rem)', color: '#fff', lineHeight: 1.1, marginBottom: 24 }}>
            Robotic systems for manufacturing biologics
          </h2>
          <p className="body" style={{ color: 'rgba(255,255,255,.7)', marginBottom: 14 }}>
            CAR-T cell therapy is a breakthrough cancer treatment where a patient's own T-cells are genetically engineered to recognize and kill cancer cells. Today it's a highly manual, contamination-prone process — we're automating it end to end.
          </p>
          <p className="body" style={{ color: 'rgba(255,255,255,.7)' }}>
            I design consumables and cartridges for next-generation therapeutic robotic manufacturing.
          </p>
          <div className="label on-dark" style={{ marginTop: 36, color: 'rgba(255,255,255,.5)' }}>Key partners</div>
          <div className="partners">
            {[['ThermoFisher','Global bioprocessing leader'],['Nvidia','Isaac robotics platform'],['AstraZeneca','Cell therapy collaboration'],['Legend Biotech','CAR-T manufacturing']].map(([n, s]) => (
              <div className="partner" key={n}><b>{n}</b><span>{s}</span></div>
            ))}
          </div>
          <a className="btn btn-gold btn-sm" href="https://www.multiplylabs.com/" target="_blank" rel="noopener noreferrer">Visit Multiply Labs ↗</a>
          <div className="press">
            <div className="press-label">In the press</div>
            {PRESS.map(([l, h]) => <a key={l} href={h} target="_blank" rel="noopener noreferrer">{l} ↗</a>)}
          </div>
        </div></FadeUp>
        <FadeUp delay={120}>
          <div className="collage">
            <Photo src="Multiply_Labs_Cluster_Exterior.jpg" alt="Multiply Labs robotic cell-therapy manufacturing cluster" onOpen={setLb} style={{ gridColumn: 'span 2', height: 300 }} />
            <Photo src="Multiply_Labs_Robot_Arm.jpg" alt="Robotic arm inside a Multiply Labs cluster" onOpen={setLb} style={{ height: 170, borderRadius: 10 }} />
            <Photo src="Multiply_Labs_Team_1.jpg" alt="The Multiply Labs team" onOpen={setLb} style={{ height: 170, borderRadius: 10 }} />
          </div>
        </FadeUp>
      </div>
      {lb && <Lightbox images={ML_PHOTOS} start={ML_PHOTOS.indexOf(lb)} onClose={() => setLb(null)} />}
    </section>
  );
};

// "Beyond work" drawn as an exploded-view engineering drawing. Each hobby is a
// part with a balloon number, a leader line to the main assembly, and a spec
// callout. Scrolling the section into view pulls the assembly apart.
const PARTS = [
  { key: 'Hiking', pn: 'WN-101', name: 'Trail module', pos: 'xp-tl', cover: 'Hiking_1.JPG', coverPos: '50% 40%',
    specs: [['Terrain', 'California & beyond'], ['Drive', '2 legs, 4WD on scrambles'], ['Duty cycle', 'Every free weekend']] },
  { key: 'Skiing', pn: 'WN-102', name: 'Descent module', pos: 'xp-tr', cover: 'Skiing_1.jpg', coverPos: '50% 35%',
    specs: [['Range', 'Tahoe to the Alps'], ['Operating temp', 'Below 0 °C'], ['Known failure mode', 'Occasional yard sale']] },
  { key: 'Travel', pn: 'WN-103', name: 'Exploration module', pos: 'xp-bl', cover: 'Travel_3.jpg', coverPos: '50% 20%',
    specs: [['Range', 'Global'], ['Payload', 'Carry-on only'], ['Output', 'Inspiration, everywhere']] },
  { key: 'Robotics', pn: 'WN-104', name: 'Origin module', pos: 'xp-br', cover: 'Robotics_4.jpg', coverPos: '50% 30%',
    specs: [['Installed', 'Long before it was a job'], ['Material', 'Aluminum, PLA, persistence'], ['Status', 'Still the obsession']] },
];

const AboutSection = () => {
  const stage = useRef(null);
  const core = useRef(null);
  const parts = useRef({});
  const [lines, setLines] = useState([]);
  const [open, setOpen] = useState(null);
  const [hot, setHot] = useState(null);

  // Leader lines + explode vectors, measured from the real layout
  useEffect(() => {
    const el = stage.current; if (!el) return;
    const measure = () => {
      // offsetLeft/Top give the resting layout, unaffected by the explode transform
      const c = core.current;
      const cx = c.offsetLeft + c.offsetWidth / 2;
      const cy = c.offsetTop + c.offsetWidth / 2;          // centre of the round portrait
      const r = c.offsetWidth / 2 + 6;
      const out = PARTS.map(p => {
        const node = parts.current[p.key]; if (!node) return null;
        const b = node.querySelector('.xp-balloon');
        const bx = node.offsetLeft + b.offsetLeft + b.offsetWidth / 2;
        const by = node.offsetTop + b.offsetTop + b.offsetHeight / 2;
        const dx = bx - cx, dy = by - cy, d = Math.hypot(dx, dy) || 1;
        const px = node.offsetLeft + node.offsetWidth / 2, py = node.offsetTop + node.offsetHeight / 2;
        node.style.setProperty('--vx', `${(cx - px).toFixed(0)}px`);
        node.style.setProperty('--vy', `${(cy - py).toFixed(0)}px`);
        return { key: p.key, x1: cx + dx / d * r, y1: cy + dy / d * r, x2: bx - dx / d * 16, y2: by - dy / d * 16 };
      }).filter(Boolean);
      setLines(out);
    };
    measure();
    const ro = new ResizeObserver(measure); ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Scroll progress: 0 = assembled (parts tucked behind the core), 1 = exploded
  useEffect(() => {
    const el = stage.current; if (!el) return;
    const still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame = 0;
    const rot = { 'xp-tl': -8, 'xp-bl': 6, 'xp-tr': 7, 'xp-br': -5 };
    const svg = el.querySelector('.xp-lines');
    let last = -1;
    // Moves each part directly (compositor-only transform + opacity) instead of
    // re-styling the whole section through a CSS variable on every frame.
    const apply = p => {
      if (Math.abs(p - last) < 0.002) return; last = p;
      const q = 1 - p;
      PARTS.forEach(part => {
        const node = parts.current[part.key]; if (!node) return;
        const vx = parseFloat(node.style.getPropertyValue('--vx')) || 0;
        const vy = parseFloat(node.style.getPropertyValue('--vy')) || 0;
        node.style.transform = `translate3d(${(vx * q * .92).toFixed(1)}px,${(vy * q * .92).toFixed(1)}px,0) scale(${(.55 + .45 * p).toFixed(3)}) rotate(${(q * rot[part.pos]).toFixed(2)}deg)`;
        node.style.opacity = Math.min(1, .15 + p).toFixed(3);
      });
      if (svg) svg.style.opacity = Math.max(0, Math.min(1, (p - .55) * 2.2)).toFixed(3);
    };
    const update = () => {
      frame = 0;
      if (still || window.innerWidth <= 900) { apply(1); return; }
      const r = el.getBoundingClientRect(), vh = window.innerHeight;
      if (r.bottom < -200 || r.top > vh + 200) return;
      const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (vh * 0.6)));
      apply(1 - Math.pow(1 - p, 3));
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    const onResize = () => { last = -1; onScroll(); };
    window.addEventListener('resize', onResize);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onResize); cancelAnimationFrame(frame); };
  }, []);

  const active = open && aboutCategories[open];
  return (
    <section id="about" className="xp-section" aria-labelledby="about-title">
      <div className="wrap">
        <div className="xp-sheet">
          <header className="xp-header">
            <div>
              <div className="label on-dark">Life outside the lab</div>
              <h2 id="about-title" className="xp-title">Play</h2>
              <p className="xp-lede">An exploded view of what keeps me going outside the office. Select a part to see the photos.</p>
            </div>
            <div className="xp-sec">SECTION A–A</div>
          </header>

          <div className="xp-stage" ref={stage}>
            <svg className="xp-lines" aria-hidden="true">
              {lines.map(l => (
                <g key={l.key} className={hot === l.key ? 'on' : ''}>
                  <line x1={l.x1} y1={l.y1} x2={l.x2} y2={l.y2} />
                  <circle cx={l.x1} cy={l.y1} r="3" />
                </g>
              ))}
            </svg>

            <div className="xp-core" ref={core}>
              <img src="William_Nuveen_Portrait.jpg" alt="William Nuveen" loading="lazy" />
              <div className="xp-core-tag"><b>ASSY-000</b><span>W. Nuveen · main assembly</span></div>
            </div>

            {PARTS.map((p, i) => (
              <div key={p.key} className={`xp-part ${p.pos}`} ref={n => { parts.current[p.key] = n; }}
                   onMouseEnter={() => setHot(p.key)} onMouseLeave={() => setHot(null)}>
                <button className="xp-photo" onClick={() => setOpen(p.key)}
                        onFocus={() => setHot(p.key)} onBlur={() => setHot(null)}
                        aria-label={`${p.key}: view ${aboutCategories[p.key].photos.length} photos`}>
                  <Img src={'covers/' + p.cover.replace(/\.[^.]+$/, '.jpg')} alt="" style={{ objectPosition: p.coverPos }} />
                  <span className="xp-count">{aboutCategories[p.key].photos.length} photos ↗</span>
                </button>
                <span className="xp-balloon" aria-hidden="true">{i + 1}</span>
                <div className="xp-caption">{p.key}</div>
              </div>
            ))}
          </div>

          <footer className="xp-titleblock" aria-hidden="true">
            <div><span>Title</span><b>Play — exploded view</b></div>
            <div><span>Dwg no.</span><b>WN-002</b></div>
            <div><span>Scale</span><b>1 : 1</b></div>
            <div><span>Drawn</span><b>W. Nuveen</b></div>
            <div><span>Sheet</span><b>1 of 1</b></div>
          </footer>
        </div>
      </div>
      {active && (() => { const part = PARTS.find(x => x.key === open); return (
        <Lightbox images={active.photos} start={Math.max(0, active.photos.indexOf(part.cover))}
                  title={open} caption={active.desc} thumbs={active.photos.map(thumbOf)} onClose={() => setOpen(null)} />); })()}
    </section>
  );
};

// ─── APP ───────────────────────────────────────────────────
const App = () => {
  // Old links to a job (/#career-ocado) forward to its page
  useEffect(() => {
    const m = window.location.hash.match(/^#career-(.+)$/);
    if (m && careerPages[m[1]]) window.location.replace(careerHref(m[1]));
  }, []);

  return (
    <div>
      <a className="skip" href="#main">Skip to content</a>
      <Nav homeHref="#" />

      <main id="main">
      <section className="hero hero-sheets">
        <div className="wrap hero-inner">
          <p className="hero-kicker">Robotics hardware engineer / San Francisco</p>
          <HeroSheets />
          <div className="hero-intro">
          <img className="hero-portrait" src="web/portrait.jpg" alt="William Nuveen" width="72" height="72" />
          <h1 className="hero-line hero-line-sm">
            Hi, I'm William Nuveen — a <em>robotics hardware engineer</em> designing consumables for cell‑therapy robots at <em>Multiply&nbsp;Labs</em>.
          </h1>
          </div>
          <div className="hero-logos" aria-label="Companies I've worked at">
            {/* Neato has shut down, so its logo links to William's own Neato project page */}
            {[['multiply-labs','Multiply Labs','https://www.multiplylabs.com/'],['ocado','Ocado Technology','https://www.ocadogroup.com/about-us/our-technology'],['neato','Neato Robotics','projects/neato-vorwerk-robot-vacuums/'],['kohler','Kohler','https://www.kohler.com/']].map(([f,n,u]) =>
              u.startsWith('http')
                ? <a key={f} href={u} target="_blank" rel="noopener noreferrer" aria-label={n}><img src={`logos/${f}.png`} alt={n} className={'hl-' + f} /></a>
                : <a key={f} href={u} aria-label={`${n} projects`}><img src={`logos/${f}.png`} alt={n} className={'hl-' + f} /></a>)}
          </div>
        </div>
      </section>

      <Timeline />

      <section id="portfolio" className="section">
        <div className="wrap">
          <FadeUp><div className="proj-head">
            <div>
              <div className="label">Mechanical design</div>
              <h2 className="h2" style={{ fontSize: 'clamp(2.5rem,5vw,3.8rem)' }}>Work</h2>
            </div>
            <a className="proj-all" href="projects/">All {portfolioItems.length} projects →</a>
          </div></FadeUp>
          <ProjectGrid />
        </div>
      </section>

      <section id="contact" style={{ background: 'var(--navy)', padding: '100px 0', textAlign: 'center' }}>
        <div className="wrap">
          <FadeUp>
            <div className="label on-dark">Get in touch</div>
            <h2 className="serif" style={{ fontWeight: 400, fontSize: 'clamp(2.5rem,5vw,4rem)', color: '#fff', lineHeight: 1.05, marginBottom: 24 }}>Let's build something great</h2>
            <p style={{ color: 'rgba(255,255,255,.7)', maxWidth: 520, margin: '0 auto 12px' }}>San Francisco, CA{CONTACT_EMAIL && ` · ${CONTACT_EMAIL}`}</p>
            <p style={{ color: 'rgba(255,255,255,.6)', fontSize: '.92rem', maxWidth: 520, margin: '0 auto 44px' }}>
              Open to consulting on product design, consumables engineering, and robotics hardware. Email me about your project.
            </p>
            <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
              {CONTACT_EMAIL && <a className="btn btn-gold" href={`mailto:${CONTACT_EMAIL}?subject=Consulting%20inquiry`}>Email William</a>}
              <a className="btn btn-ghost" href={RESUME} target="_blank" rel="noopener noreferrer">Download résumé ↗</a>
              <a className="btn btn-ghost" href="https://www.linkedin.com/in/williamnuveen/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            </div>
          </FadeUp>
        </div>
      </section>

      </main>

      <Footer />

    </div>
  );
};

// ─── PLAY PAGE ─────────────────────────────────────────────
const PlayPage = () => {
  return (
    <div>
      <a className="skip" href="play/#main">Skip to content</a>
      <Nav page="play" />
      <main id="main" className="play-main">
        <AboutSection />
      </main>
      <Footer />
    </div>
  );
};

export default App;
export { STATS, PlayPage, CareerPage, ContactBand, careerHref, sized, YouTube, CONTACT_EMAIL, Nav, careerPages, experiences, SKILL_GROUPS, RESUME, portfolioItems, ProjectCard, Gallery, Footer, FadeUp, projectHref };
