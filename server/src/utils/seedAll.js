require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const slugify = require('./slugify');

const User = require('../models/User');
const Speciality = require('../models/Speciality');
const Hospital = require('../models/Hospital');
const Doctor = require('../models/Doctor');
const LabTest = require('../models/LabTest');
const Surgery = require('../models/Surgery');
const HealthContent = require('../models/HealthContent');

const initialSpecialities = [
  { name: 'Cardiologist', description: 'Heart & cardiovascular system specialist' },
  { name: 'Dermatologist', description: 'Skin, hair, and nail specialist' },
  { name: 'General Physician', description: 'General medical practitioner for primary care' },
  { name: 'Pediatrician', description: 'Child healthcare and infant specialist' },
  { name: 'Orthopedic', description: 'Bone, joint, and spine specialist' },
  { name: 'Gynecologist', description: 'Women healthcare and pregnancy specialist' },
  { name: 'Neurologist', description: 'Brain, nerves, and nervous system specialist' },
  { name: 'Psychiatrist', description: 'Mental health and behavioral specialist' },
  { name: 'Dentist', description: 'Oral health, teeth, and dental care specialist' },
  { name: 'ENT Specialist', description: 'Ear, nose, and throat specialist' },
  { name: 'Ophthalmologist', description: 'Eye and vision care specialist' },
  { name: 'Gastroenterologist', description: 'Digestive system, stomach, and liver specialist' },
  { name: 'Pulmonologist', description: 'Lungs and respiratory system specialist' },
  { name: 'Nephrologist', description: 'Kidney care and renal specialist' },
  { name: 'Endocrinologist', description: 'Hormones, diabetes, and thyroid specialist' },
  { name: 'Oncologist', description: 'Cancer care and oncology specialist' },
  { name: 'Urologist', description: 'Urinary system and male reproductive health' },
  { name: 'Radiologist', description: 'Medical imaging and diagnostic radiology' },
  { name: 'General Surgeon', description: 'Surgical care and procedures' },
  { name: 'Physiotherapist', description: 'Physical therapy and rehabilitation specialist' },
];

const seedAll = async () => {
  try {
    await connectDB();
    console.log('Connected to MongoDB for seeding...\n');

    // 1. Seed Super Admin
    const adminEmail = process.env.SUPER_ADMIN_EMAIL || 'admin@sehatbuddy.com';
    const adminMobile = process.env.SUPER_ADMIN_MOBILE || '9999999999';
    const adminPassword = process.env.SUPER_ADMIN_PASSWORD || 'secureAdminPassword123';

    let admin = await User.findOne({ email: adminEmail });
    if (!admin) {
      admin = await User.create({
        name: 'Super Admin',
        email: adminEmail,
        mobile: adminMobile,
        password: adminPassword,
        role: 'SUPER_ADMIN',
        isEmailVerified: true,
        isMobileVerified: true,
      });
      console.log(`Created Super Admin: ${adminEmail}`);
    } else {
      console.log(`Super Admin already exists: ${adminEmail}`);
    }

    // 2. Seed Specialities
    const specMap = {};
    let specCreated = 0;
    for (const spec of initialSpecialities) {
      const slug = slugify(spec.name);
      let doc = await Speciality.findOne({ $or: [{ name: spec.name }, { slug }] });
      if (!doc) {
        doc = await Speciality.create({
          name: spec.name,
          slug,
          description: spec.description,
          isActive: true,
        });
        specCreated++;
      }
      specMap[spec.name] = doc._id;
    }
    console.log(`Specialities ready (${specCreated} newly created, ${Object.keys(specMap).length} total).`);

    // 3. Seed Hospitals
    const hospitalsData = [
      {
        name: 'Fortis Hospital Bannerghatta',
        description: 'Leading multispeciality tertiary care hospital known for cardiac sciences, orthopedics, and 24x7 trauma care.',
        phone: '+91-80-66214444',
        email: 'care.bangalore@fortisdemo.com',
        website: 'https://www.fortishealthcare.com',
        address: '154/9 Bannerghatta Road',
        locality: 'Bannerghatta',
        city: 'Bangalore',
        state: 'Karnataka',
        pincode: '560076',
        hospitalType: 'MULTISPECIALITY',
        establishedYear: 2006,
        numberOfBeds: 280,
        specialities: [specMap['Cardiologist'], specMap['Orthopedic'], specMap['Neurologist'], specMap['General Surgeon']],
        facilities: ['24x7 Emergency', 'ICU & NICU', 'Cath Lab', 'MRI & CT Scan', 'In-house Pharmacy', 'Blood Bank'],
        emergencyAvailable: true,
        is24x7: true,
      },
      {
        name: 'Apollo Hospitals Indraprastha',
        description: 'JCI-accredited superspeciality hospital offering advanced surgical care, diagnostics, and organ transplants.',
        phone: '+91-11-71791090',
        email: 'helpdesk.delhi@apollodemo.com',
        website: 'https://www.apollohospitals.com',
        address: 'Sarita Vihar, Delhi Mathura Road',
        locality: 'Sarita Vihar',
        city: 'New Delhi',
        state: 'Delhi',
        pincode: '110076',
        hospitalType: 'SUPERSPECIALITY',
        establishedYear: 1996,
        numberOfBeds: 710,
        specialities: [specMap['Cardiologist'], specMap['Oncologist'], specMap['Gastroenterologist'], specMap['Nephrologist']],
        facilities: ['24x7 Trauma Center', 'Robotic Surgery', 'Dialysis Unit', 'PET-CT', 'Cafeteria', 'Ambulance Fleet'],
        emergencyAvailable: true,
        is24x7: true,
      },
      {
        name: 'Kokilaben Dhirubhai Ambani Hospital',
        description: 'Comprehensive quaternary care hospital in Mumbai with full-time specialist system and modern diagnostics.',
        phone: '+91-22-42696969',
        email: 'info.mumbai@kokilabendemo.com',
        website: 'https://www.kokilabenhospital.com',
        address: 'Rao Saheb Achutrao Patwardhan Marg, Four Bungalows',
        locality: 'Andheri West',
        city: 'Mumbai',
        state: 'Maharashtra',
        pincode: '400053',
        hospitalType: 'SUPERSPECIALITY',
        establishedYear: 2009,
        numberOfBeds: 750,
        specialities: [specMap['Gynecologist'], specMap['Pediatrician'], specMap['Dermatologist'], specMap['Endocrinologist']],
        facilities: ['24x7 Pharmacy', 'Maternity Suites', 'Pediatric ICU', 'Rehab & Physiotherapy', 'Parking'],
        emergencyAvailable: true,
        is24x7: true,
      },
      {
        name: 'Max Super Speciality Hospital Saket',
        description: 'Premier healthcare institution delivering excellence in minimally invasive surgeries, cardiology, and eye care.',
        phone: '+91-11-26515050',
        email: 'care.saket@maxdemo.com',
        website: 'https://www.maxhealthcare.in',
        address: '1, 2 Press Enclave Marg',
        locality: 'Saket',
        city: 'New Delhi',
        state: 'Delhi',
        pincode: '110017',
        hospitalType: 'MULTISPECIALITY',
        establishedYear: 2006,
        numberOfBeds: 530,
        specialities: [specMap['Ophthalmologist'], specMap['ENT Specialist'], specMap['Pulmonologist'], specMap['General Physician']],
        facilities: ['24x7 Emergency', 'Modular OTs', 'Sleep Lab', 'Diagnostic Wing', 'Valet Parking'],
        emergencyAvailable: true,
        is24x7: true,
      },
    ];

    const hospitalDocs = [];
    let hospCreated = 0;
    for (const h of hospitalsData) {
      const slug = slugify(h.name);
      let doc = await Hospital.findOne({ $or: [{ name: h.name }, { slug }] });
      if (!doc) {
        doc = await Hospital.create({ ...h, slug, isActive: true });
        hospCreated++;
      }
      hospitalDocs.push(doc);
    }
    console.log(`Hospitals ready (${hospCreated} newly created, ${hospitalDocs.length} total).`);

    // 4. Seed Doctors
    const doctorsData = [
      {
        firstName: 'Ananya',
        lastName: 'Sharma',
        gender: 'FEMALE',
        specialities: [specMap['Cardiologist']],
        qualifications: ['MBBS', 'MD (Medicine)', 'DM (Cardiology)'],
        experience: 14,
        registrationNumber: 'MCI-45102',
        registrationCouncil: 'Medical Council of India',
        languages: ['English', 'Hindi'],
        about: 'Senior interventional cardiologist specializing in preventive cardiology, hypertension, and non-invasive cardiac imaging.',
        consultationFee: 1200,
        consultationType: 'BOTH',
        locations: [
          {
            hospitalId: hospitalDocs[0]._id,
            address: hospitalDocs[0].address,
            locality: hospitalDocs[0].locality,
            city: hospitalDocs[0].city,
            state: hospitalDocs[0].state,
            pincode: hospitalDocs[0].pincode,
          },
        ],
        availability: [
          { day: 'MONDAY', startTime: '09:30 AM', endTime: '01:30 PM' },
          { day: 'WEDNESDAY', startTime: '09:30 AM', endTime: '01:30 PM' },
          { day: 'FRIDAY', startTime: '02:00 PM', endTime: '06:00 PM' },
        ],
      },
      {
        firstName: 'Rajesh',
        lastName: 'Verma',
        gender: 'MALE',
        specialities: [specMap['Orthopedic'], specMap['General Surgeon']],
        qualifications: ['MBBS', 'MS (Orthopedics)'],
        experience: 18,
        registrationNumber: 'DMC-33891',
        registrationCouncil: 'Delhi Medical Council',
        languages: ['English', 'Hindi'],
        about: 'Joint replacement and sports injury specialist with over 3,500 successful knee and hip replacement surgeries.',
        consultationFee: 1000,
        consultationType: 'IN_PERSON',
        locations: [
          {
            hospitalId: hospitalDocs[3]._id,
            address: hospitalDocs[3].address,
            locality: hospitalDocs[3].locality,
            city: hospitalDocs[3].city,
            state: hospitalDocs[3].state,
            pincode: hospitalDocs[3].pincode,
          },
        ],
        availability: [
          { day: 'TUESDAY', startTime: '10:00 AM', endTime: '03:00 PM' },
          { day: 'THURSDAY', startTime: '10:00 AM', endTime: '03:00 PM' },
          { day: 'SATURDAY', startTime: '10:00 AM', endTime: '01:00 PM' },
        ],
      },
      {
        firstName: 'Priya',
        lastName: 'Nair',
        gender: 'FEMALE',
        specialities: [specMap['Dermatologist']],
        qualifications: ['MBBS', 'MD (Dermatology, Venereology & Leprosy)'],
        experience: 9,
        registrationNumber: 'MMC-78210',
        registrationCouncil: 'Maharashtra Medical Council',
        languages: ['English', 'Hindi', 'Malayalam'],
        about: 'Clinical and cosmetic dermatologist treating acne, eczema, hair loss, and skin allergies with evidence-based care.',
        consultationFee: 800,
        consultationType: 'BOTH',
        locations: [
          {
            hospitalId: hospitalDocs[2]._id,
            address: hospitalDocs[2].address,
            locality: hospitalDocs[2].locality,
            city: hospitalDocs[2].city,
            state: hospitalDocs[2].state,
            pincode: hospitalDocs[2].pincode,
          },
        ],
        availability: [
          { day: 'MONDAY', startTime: '11:00 AM', endTime: '04:00 PM' },
          { day: 'THURSDAY', startTime: '11:00 AM', endTime: '04:00 PM' },
          { day: 'SATURDAY', startTime: '10:00 AM', endTime: '02:00 PM' },
        ],
      },
      {
        firstName: 'Vikram',
        lastName: 'Mehta',
        gender: 'MALE',
        specialities: [specMap['General Physician']],
        qualifications: ['MBBS', 'MD (Internal Medicine)'],
        experience: 11,
        registrationNumber: 'DMC-51209',
        registrationCouncil: 'Delhi Medical Council',
        languages: ['English', 'Hindi', 'Punjabi'],
        about: 'Internal medicine specialist managing diabetes, thyroid disorders, seasonal fevers, and preventive adult health.',
        consultationFee: 600,
        consultationType: 'BOTH',
        locations: [
          {
            hospitalId: hospitalDocs[1]._id,
            address: hospitalDocs[1].address,
            locality: hospitalDocs[1].locality,
            city: hospitalDocs[1].city,
            state: hospitalDocs[1].state,
            pincode: hospitalDocs[1].pincode,
          },
        ],
        availability: [
          { day: 'MONDAY', startTime: '09:00 AM', endTime: '02:00 PM' },
          { day: 'TUESDAY', startTime: '09:00 AM', endTime: '02:00 PM' },
          { day: 'WEDNESDAY', startTime: '09:00 AM', endTime: '02:00 PM' },
          { day: 'FRIDAY', startTime: '09:00 AM', endTime: '02:00 PM' },
        ],
      },
      {
        firstName: 'Meera',
        lastName: 'Kulkarni',
        gender: 'FEMALE',
        specialities: [specMap['Gynecologist']],
        qualifications: ['MBBS', 'MS (Obstetrics & Gynecology)'],
        experience: 15,
        registrationNumber: 'MMC-64012',
        registrationCouncil: 'Maharashtra Medical Council',
        languages: ['English', 'Hindi', 'Marathi'],
        about: 'Experienced obstetrician and gynecologist guiding high-risk pregnancies, PCOS care, and minimally invasive gynecological procedures.',
        consultationFee: 1100,
        consultationType: 'BOTH',
        locations: [
          {
            hospitalId: hospitalDocs[2]._id,
            address: hospitalDocs[2].address,
            locality: hospitalDocs[2].locality,
            city: hospitalDocs[2].city,
            state: hospitalDocs[2].state,
            pincode: hospitalDocs[2].pincode,
          },
        ],
        availability: [
          { day: 'TUESDAY', startTime: '10:30 AM', endTime: '03:30 PM' },
          { day: 'FRIDAY', startTime: '10:30 AM', endTime: '03:30 PM' },
        ],
      },
      {
        firstName: 'Arjun',
        lastName: 'Rao',
        gender: 'MALE',
        specialities: [specMap['Pediatrician']],
        qualifications: ['MBBS', 'MD (Pediatrics)'],
        experience: 10,
        registrationNumber: 'KMC-89314',
        registrationCouncil: 'Karnataka Medical Council',
        languages: ['English', 'Hindi', 'Kannada'],
        about: 'Child specialist focused on newborn care, childhood immunizations, nutrition, and pediatric respiratory infections.',
        consultationFee: 700,
        consultationType: 'BOTH',
        locations: [
          {
            hospitalId: hospitalDocs[0]._id,
            address: hospitalDocs[0].address,
            locality: hospitalDocs[0].locality,
            city: hospitalDocs[0].city,
            state: hospitalDocs[0].state,
            pincode: hospitalDocs[0].pincode,
          },
        ],
        availability: [
          { day: 'MONDAY', startTime: '04:00 PM', endTime: '08:00 PM' },
          { day: 'WEDNESDAY', startTime: '04:00 PM', endTime: '08:00 PM' },
          { day: 'SATURDAY', startTime: '10:00 AM', endTime: '02:00 PM' },
        ],
      },
    ];

    let docCreated = 0;
    for (const d of doctorsData) {
      const existing = await Doctor.findOne({ registrationNumber: d.registrationNumber });
      if (!existing) {
        await Doctor.create({ ...d, isActive: true });
        docCreated++;
      }
    }
    console.log(`Doctors ready (${docCreated} newly created).`);

    // 5. Seed Lab Tests
    const labTestsData = [
      {
        name: 'Complete Blood Count (CBC)',
        shortDescription: 'Evaluates overall health and detects anemia, infection, and blood disorders.',
        description: 'A Complete Blood Count measures red blood cells, white blood cells, hemoglobin, hematocrit, and platelets to give a comprehensive snapshot of your blood health.',
        category: 'Blood Test',
        sampleType: 'Blood (EDTA)',
        preparationInstructions: 'No fasting required. Drink plenty of water before sample collection.',
        reportTime: '6 - 12 Hours',
        price: 500,
        discountedPrice: 350,
        parametersCovered: ['Hemoglobin', 'RBC Count', 'WBC Count', 'Platelet Count', 'MCV / MCH / MCHC'],
        speciality: specMap['General Physician'],
        isPopular: true,
      },
      {
        name: 'Lipid Profile',
        shortDescription: 'Cholesterol and triglyceride screening to assess cardiovascular risk.',
        description: 'Measures HDL (good) cholesterol, LDL (bad) cholesterol, VLDL, and triglycerides to help monitor heart health and stroke risk.',
        category: 'Cardiac & Wellness',
        sampleType: 'Blood (Serum)',
        preparationInstructions: '10 to 12 hours of overnight fasting is recommended (water is allowed).',
        reportTime: '12 Hours',
        price: 900,
        discountedPrice: 599,
        parametersCovered: ['Total Cholesterol', 'HDL Cholesterol', 'LDL Cholesterol', 'Triglycerides', 'Total/HDL Ratio'],
        speciality: specMap['Cardiologist'],
        isPopular: true,
      },
      {
        name: 'Thyroid Function Test (TFT - T3, T4, TSH)',
        shortDescription: 'Checks thyroid gland hormone levels to diagnose hypothyroidism or hyperthyroidism.',
        description: 'Measures Triiodothyronine (T3), Thyroxine (T4), and Thyroid Stimulating Hormone (TSH) to evaluate metabolism and thyroid balance.',
        category: 'Hormones',
        sampleType: 'Blood (Serum)',
        preparationInstructions: 'Morning sample preferred. Inform the phlebotomist if taking thyroid medication.',
        reportTime: '12 - 24 Hours',
        price: 750,
        discountedPrice: 499,
        parametersCovered: ['Total T3', 'Total T4', 'TSH Ultra-Sensitive'],
        speciality: specMap['Endocrinologist'],
        isPopular: true,
      },
      {
        name: 'HbA1c (Glycated Hemoglobin)',
        shortDescription: 'Shows your average blood sugar levels over the past 2 to 3 months.',
        description: 'Essential test for diagnosing pre-diabetes and monitoring long-term blood glucose control in diabetic patients.',
        category: 'Diabetes',
        sampleType: 'Blood (EDTA)',
        preparationInstructions: 'No fasting required; can be taken at any time of day.',
        reportTime: '6 Hours',
        price: 650,
        discountedPrice: 449,
        parametersCovered: ['HbA1c %', 'Estimated Average Glucose (eAG)'],
        speciality: specMap['Endocrinologist'],
        isPopular: true,
      },
      {
        name: 'Liver Function Test (LFT)',
        shortDescription: 'Measures liver enzymes, bilirubin, and proteins to assess liver health.',
        description: 'Detects liver inflammation, fatty liver, jaundice, or medication-induced liver stress through 11 key biomarkers.',
        category: 'Organ Function',
        sampleType: 'Blood (Serum)',
        preparationInstructions: 'Avoid alcohol for 24 hours prior. 8-hour fasting recommended.',
        reportTime: '12 Hours',
        price: 850,
        discountedPrice: 550,
        parametersCovered: ['Bilirubin (Total/Direct)', 'SGOT (AST)', 'SGPT (ALT)', 'Alkaline Phosphatase', 'Albumin & Total Protein'],
        speciality: specMap['Gastroenterologist'],
        isPopular: false,
      },
      {
        name: 'Vitamin D & Vitamin B12 Combo',
        shortDescription: 'Checks essential bone, immunity, and nerve-health vitamins.',
        description: 'Ideal for fatigue, bone aches, hair fall, and tingling sensations caused by common Vitamin D or B12 deficiencies.',
        category: 'Vitamins',
        sampleType: 'Blood (Serum)',
        preparationInstructions: 'No special fasting required.',
        reportTime: '24 Hours',
        price: 2200,
        discountedPrice: 1299,
        parametersCovered: ['25-Hydroxy Vitamin D', 'Vitamin B12 (Cyanocobalamin)'],
        speciality: specMap['General Physician'],
        isPopular: true,
      },
    ];

    let testCreated = 0;
    for (const t of labTestsData) {
      const slug = slugify(t.name);
      const existing = await LabTest.findOne({ $or: [{ name: t.name }, { slug }] });
      if (!existing) {
        await LabTest.create({ ...t, slug, isActive: true });
        testCreated++;
      }
    }
    console.log(`Lab Tests ready (${testCreated} newly created).`);

    // 6. Seed Surgeries
    const surgeriesData = [
      {
        name: 'Total Knee Replacement',
        shortDescription: 'Surgical replacement of damaged knee joint surfaces with durable medical implants.',
        description: 'Recommended for severe arthritis or knee injury where pain limits daily walking and climbing stairs.',
        category: 'Orthopedics',
        speciality: specMap['Orthopedic'],
        commonIndications: ['Severe Osteoarthritis', 'Rheumatoid Arthritis', 'Post-traumatic Knee Degeneration'],
        procedureOverview: 'Damaged cartilage and bone ends are resurfaced and fitted with metal and medical-grade polyethylene components under spinal or general anesthesia.',
        preparationInstructions: 'Pre-op cardiac & blood clearance, stop blood thinners as advised by your surgeon, and fast 8 hours before surgery.',
        recoveryInformation: 'Assisted walking begins within 24–48 hours; full physiotherapy recovery typically spans 6 to 12 weeks.',
        risksAndConsiderations: 'Standard surgical risks include infection, blood clots, or stiffness, minimized by sterile modular OTs and guided physiotherapy.',
        estimatedDuration: '1.5 - 2 Hours',
        estimatedCostMin: 150000,
        estimatedCostMax: 260000,
        isPopular: true,
      },
      {
        name: 'Laparoscopic Cholecystectomy (Gallbladder Removal)',
        shortDescription: 'Minimally invasive keyhole surgery to remove gallstones and the gallbladder.',
        description: 'Keyhole laparoscopic surgery using tiny incisions for faster recovery and minimal scarring.',
        category: 'General Surgery',
        speciality: specMap['General Surgeon'],
        commonIndications: ['Symptomatic Gallstones', 'Acute Cholecystitis', 'Biliary Colic'],
        procedureOverview: 'Performed via 3–4 tiny abdominal ports using a high-definition laparoscope camera to safely detach and remove the gallbladder.',
        preparationInstructions: 'Overnight fasting from midnight; pre-anesthesia ultrasound and LFT review.',
        recoveryInformation: 'Most patients are discharged within 24–48 hours and resume desk work in 5 to 7 days.',
        risksAndConsiderations: 'Mild shoulder-tip gas discomfort for 1-2 days; low complication rate in experienced hands.',
        estimatedDuration: '45 - 60 Mins',
        estimatedCostMin: 45000,
        estimatedCostMax: 85000,
        isPopular: true,
      },
      {
        name: 'Phaco Cataract Surgery with IOL',
        shortDescription: 'Painless, bladeless/micro-incision cataract removal with intraocular lens implant.',
        description: 'Restores clear, crisp vision by replacing the clouded natural eye lens with a foldable artificial lens.',
        category: 'Ophthalmology',
        speciality: specMap['Ophthalmologist'],
        commonIndications: ['Blurred or Cloudy Vision', 'Glare Sensitivity', 'Difficulty Driving at Night'],
        procedureOverview: 'Ultrasonic phacoemulsification gently dissolves the cloudy lens through a sub-2.2mm micro-incision, followed by foldable IOL placement.',
        preparationInstructions: 'Biometry eye measurements and prescribed antibiotic eye drops 1–2 days prior.',
        recoveryInformation: 'Day-care procedure; return home in 2–3 hours. Clear vision improves rapidly over 48 hours.',
        risksAndConsiderations: 'Avoid rubbing the eye or splashing water directly into the eye for 2 weeks.',
        estimatedDuration: '20 - 30 Mins',
        estimatedCostMin: 22000,
        estimatedCostMax: 55000,
        isPopular: true,
      },
      {
        name: 'Coronary Angioplasty (PTCA with Stent)',
        shortDescription: 'Minimally invasive procedure to open blocked heart arteries and restore blood flow.',
        description: 'Uses a tiny balloon catheter and drug-eluting stent to relieve chest pain and prevent heart attacks.',
        category: 'Cardiology',
        speciality: specMap['Cardiologist'],
        commonIndications: ['Coronary Artery Blockage', 'Unstable Angina', 'Acute Myocardial Infarction'],
        procedureOverview: 'Performed via wrist (radial) or groin artery access in a Cath Lab under local anesthesia, deploying a stent to keep the artery open.',
        preparationInstructions: '6-hour fasting, kidney function tests, and antiplatelet pre-loading.',
        recoveryInformation: '2–3 days hospital monitoring; light walking within 24 hours.',
        risksAndConsiderations: 'Requires strict adherence to prescribed dual antiplatelet medications post-procedure.',
        estimatedDuration: '45 - 90 Mins',
        estimatedCostMin: 120000,
        estimatedCostMax: 240000,
        isPopular: false,
      },
    ];

    let surgCreated = 0;
    for (const s of surgeriesData) {
      const slug = slugify(s.name);
      const existing = await Surgery.findOne({ $or: [{ name: s.name }, { slug }] });
      if (!existing) {
        await Surgery.create({ ...s, slug, isActive: true });
        surgCreated++;
      }
    }
    console.log(`Surgeries ready (${surgCreated} newly created).`);

    // 7. Seed Health Content
    const articlesData = [
      {
        title: '5 Daily Habits for a Stronger, Healthier Heart',
        excerpt: 'Simple, science-backed lifestyle changes you can start today to reduce cardiovascular risk and boost energy.',
        content: `Heart disease remains one of the most preventable chronic conditions when addressed early. Start with 30 minutes of brisk walking daily, swap refined carbs for whole grains and fiber, keep sodium under 5g/day, prioritize 7-8 hours of quality sleep, and get your blood pressure and lipid profile checked annually.\n\nIf you experience chest tightness, unusual fatigue, or shortness of breath, consult a cardiologist promptly.`,
        category: 'Heart Health',
        tags: ['Cardiology', 'Lifestyle', 'Prevention'],
        speciality: specMap['Cardiologist'],
        isFeatured: true,
      },
      {
        title: 'Understanding HbA1c: What Your 3-Month Blood Sugar Score Means',
        excerpt: 'Learn how HbA1c differs from fasting sugar tests and what target ranges doctors recommend.',
        content: `Unlike a daily finger-prick glucose reading that reflects only one moment, HbA1c measures the percentage of hemoglobin coated with sugar over the past 8 to 12 weeks.\n\n- Below 5.7%: Normal\n- 5.7% to 6.4%: Prediabetes\n- 6.5% or higher: Diabetes\n\nPairing regular HbA1c monitoring with balanced meals and strength training helps prevent long-term complications.`,
        category: 'Diabetes Care',
        tags: ['Diabetes', 'HbA1c', 'Lab Tests'],
        speciality: specMap['Endocrinologist'],
        isFeatured: true,
      },
      {
        title: 'When Should You Consider Knee Replacement Surgery?',
        excerpt: 'Key signs that conservative physiotherapy is no longer enough and how modern joint implants restore mobility.',
        content: `Many patients live with chronic knee pain longer than necessary. If knee stiffness prevents walking short distances, wakes you up at night, or fails to improve after physiotherapy and weight management, an orthopedic evaluation is recommended.\n\nModern robotic-assisted and precision knee implants allow assisted walking within 48 hours of surgery.`,
        category: 'Orthopedics',
        tags: ['Knee Pain', 'Arthritis', 'Surgery'],
        speciality: specMap['Orthopedic'],
        isFeatured: false,
      },
      {
        title: 'Essential Preventive Health Checkups by Age Group',
        excerpt: 'A practical annual checklist for adults in their 20s, 30s, 40s, and 50+.',
        content: `Preventive screening catches silent conditions like thyroid imbalance, vitamin deficiencies, high cholesterol, and fatty liver before symptoms appear.\n\n- 20s–30s: Annual CBC, Vitamin D/B12, Blood Pressure\n- 30s–40s: Add Lipid Profile, Thyroid (TFT), HbA1c, LFT/KFT\n- 50+: Add annual cardiac screening and age-specific cancer screenings.`,
        category: 'Preventive Care',
        tags: ['Checkup', 'Wellness', 'Diagnostics'],
        speciality: specMap['General Physician'],
        isFeatured: true,
      },
    ];

    let artCreated = 0;
    for (const a of articlesData) {
      const slug = slugify(a.title);
      const existing = await HealthContent.findOne({ slug });
      if (!existing) {
        await HealthContent.create({
          ...a,
          slug,
          author: admin._id,
          status: 'PUBLISHED',
          isActive: true,
          publishedAt: new Date(),
        });
        artCreated++;
      }
    }
    console.log(`Health Content ready (${artCreated} newly created).`);

    console.log('\nAll seed data populated successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedAll();
