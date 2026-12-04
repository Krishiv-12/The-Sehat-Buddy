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
        coverImage: 'https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?auto=format&fit=crop&q=80&w=900&h=500',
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
        coverImage: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=900&h=500',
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
        coverImage: 'https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&q=80&w=900&h=500',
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
        coverImage: 'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&q=80&w=900&h=500',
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
    let hospUpdated = 0;
    for (const h of hospitalsData) {
      const slug = slugify(h.name);
      let doc = await Hospital.findOne({ $or: [{ name: h.name }, { slug }] });
      if (!doc) {
        doc = await Hospital.create({ ...h, slug, isActive: true });
        hospCreated++;
      } else if (!doc.coverImage && h.coverImage) {
        doc.coverImage = h.coverImage;
        await doc.save();
        hospUpdated++;
      }
      hospitalDocs.push(doc);
    }
    console.log(`Hospitals ready (${hospCreated} newly created, ${hospUpdated} images updated, ${hospitalDocs.length} total).`);

    // 4. Seed Doctors
    const doctorsData = [
      {
        firstName: 'Ananya',
        lastName: 'Sharma',
        profileImage: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400&h=400',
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
        profileImage: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=400&h=400',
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
        profileImage: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=400&h=400',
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
        profileImage: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=400&h=400',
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
        profileImage: 'https://images.unsplash.com/photo-1651008376811-b90baee60c1f?auto=format&fit=crop&q=80&w=400&h=400',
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
        profileImage: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=400&h=400',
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
    let docUpdated = 0;
    for (const d of doctorsData) {
      const existing = await Doctor.findOne({ registrationNumber: d.registrationNumber });
      if (!existing) {
        await Doctor.create({ ...d, isActive: true });
        docCreated++;
      } else if (!existing.profileImage && d.profileImage) {
        existing.profileImage = d.profileImage;
        await existing.save();
        docUpdated++;
      }
    }
    console.log(`Doctors ready (${docCreated} newly created, ${docUpdated} images updated).`);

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
        content: `<h2>Why Daily Habits Matter for Heart Health</h2>
<p>Cardiovascular disease remains one of the leading health concerns worldwide, yet up to 80% of premature heart issues can be prevented through consistent everyday choices. You do not need extreme routines—small, sustainable habits compound over time.</p>
<h2>1. Move for at Least 30 Minutes a Day</h2>
<p>Brisk walking, cycling, or swimming strengthens your heart muscle, improves blood circulation, and lowers resting blood pressure. Aim for 150 minutes of moderate aerobic activity per week.</p>
<h2>2. Prioritize Whole, Fiber-Rich Foods</h2>
<ul>
  <li><strong>Eat more soluble fiber:</strong> Oats, lentils, apples, and leafy greens help lower LDL (bad) cholesterol.</li>
  <li><strong>Choose healthy fats:</strong> Replace deep-fried snacks with walnuts, almonds, flaxseeds, and olive or mustard oil.</li>
  <li><strong>Limit sodium:</strong> Keep daily salt intake under 5 grams (about 1 teaspoon) to protect blood vessels.</li>
</ul>
<h2>3. Protect Your Sleep Schedule</h2>
<p>Adults who consistently sleep fewer than 6 hours a night face higher risks of hypertension and inflammation. Aim for 7 to 8 hours of uninterrupted sleep in a cool, dark room.</p>
<h2>4. Manage Daily Stress</h2>
<p>Chronic stress keeps cortisol and adrenaline elevated. Ten minutes of deep breathing, meditation, or an evening walk without screens can significantly calm your nervous system.</p>
<h2>5. Schedule Annual Preventive Screenings</h2>
<p>High blood pressure and high cholesterol often have zero early symptoms. Check your Blood Pressure, Lipid Profile, and Fasting Glucose at least once a year—and consult a cardiologist promptly if you experience chest tightness, unusual fatigue, or shortness of breath.</p>`,
        featuredImage: 'https://images.unsplash.com/photo-1505576399279-565b52d4ac71?auto=format&fit=crop&q=80&w=700&h=450',
        category: 'Heart Health',
        tags: ['Cardiology', 'Lifestyle', 'Prevention'],
        speciality: specMap['Cardiologist'],
        isFeatured: true,
      },
      {
        title: 'Understanding HbA1c: What Your 3-Month Blood Sugar Score Means',
        excerpt: 'Learn how HbA1c differs from fasting sugar tests and what target ranges doctors recommend.',
        content: `<h2>What Is an HbA1c Test?</h2>
<p>Unlike a daily finger-prick blood sugar test that only captures your glucose level at one specific moment, the <strong>HbA1c (Glycated Hemoglobin)</strong> test measures your average blood sugar over the past 2 to 3 months.</p>
<h2>How to Read Your HbA1c Result</h2>
<ul>
  <li><strong>Below 5.7%:</strong> Normal blood sugar range</li>
  <li><strong>5.7% to 6.4%:</strong> Prediabetes (early warning stage—reversible with lifestyle changes)</li>
  <li><strong>6.5% or higher:</strong> Diabetes (requires medical evaluation and structured management)</li>
</ul>
<h2>Why Doctors Rely on HbA1c</h2>
<p>Because red blood cells live for roughly 90–120 days, glucose attaching to hemoglobin gives an accurate long-term picture that cannot be skewed by eating lightly the day before your test. No fasting is required to take an HbA1c blood test.</p>
<h2>Practical Steps to Lower HbA1c Safely</h2>
<ul>
  <li>Pair carbohydrates with protein and fiber (e.g., dal, paneer, salads) to avoid sharp glucose spikes.</li>
  <li>Take a 15-minute walk after lunch and dinner to help muscles absorb glucose naturally.</li>
  <li>Check HbA1c every 3 to 6 months under an Endocrinologist or General Physician's guidance.</li>
</ul>`,
        featuredImage: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80&w=700&h=450',
        category: 'Diabetes Care',
        tags: ['Diabetes', 'HbA1c', 'Lab Tests'],
        speciality: specMap['Endocrinologist'],
        isFeatured: true,
      },
      {
        title: 'When Should You Consider Knee Replacement Surgery?',
        excerpt: 'Key signs that conservative physiotherapy is no longer enough and how modern joint implants restore mobility.',
        content: `<h2>Living With Chronic Knee Pain</h2>
<p>Osteoarthritis and age-related cartilage wear can gradually turn everyday movements—like climbing stairs, getting out of a chair, or taking morning walks—into painful struggles. While early stages respond well to physiotherapy and medication, advanced joint damage may need surgical care.</p>
<h2>5 Signs It May Be Time to Consult an Orthopedic Surgeon</h2>
<ul>
  <li>Pain persists even while resting or wakes you up at night.</li>
  <li>Stiffness and swelling limit walking short distances without support.</li>
  <li>Physiotherapy, weight management, and pain relief medications no longer provide lasting relief.</li>
  <li>X-rays show severe bone-on-bone joint space narrowing.</li>
  <li>Knee pain is forcing you to give up daily independence and social activities.</li>
</ul>
<h2>What Modern Recovery Looks Like</h2>
<p>With precision surgical techniques and sterile modular operating theaters, most patients begin assisted walking within 24 to 48 hours after surgery and return to normal daily routines within 6 to 12 weeks of guided physiotherapy.</p>`,
        featuredImage: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=700&h=450',
        category: 'Orthopedics',
        tags: ['Knee Pain', 'Arthritis', 'Surgery'],
        speciality: specMap['Orthopedic'],
        isFeatured: false,
      },
      {
        title: 'Essential Preventive Health Checkups by Age Group',
        excerpt: 'A practical annual checklist for adults in their 20s, 30s, 40s, and 50+.',
        content: `<h2>Why Preventive Screening Saves Lives</h2>
<p>Many common conditions—such as thyroid imbalance, vitamin deficiencies, high cholesterol, prediabetes, and fatty liver—develop silently for years before causing noticeable symptoms. A simple annual checkup detects them early when treatment is easiest and least expensive.</p>
<h2>Recommended Checklist by Age</h2>
<ul>
  <li><strong>In Your 20s &amp; 30s:</strong> Complete Blood Count (CBC), Blood Pressure, Vitamin D &amp; B12, Fasting Blood Sugar, and BMI check every 1–2 years.</li>
  <li><strong>In Your 30s &amp; 40s:</strong> Add annual Lipid Profile, Thyroid Function Test (T3, T4, TSH), HbA1c, Liver Function Test (LFT), and Kidney Function Test (KFT).</li>
  <li><strong>50 &amp; Above:</strong> Continue annual metabolic &amp; cardiac screening (ECG / Echo as advised), bone density check, eye exam, and age-appropriate cancer screenings.</li>
</ul>
<h2>Prepare for Your Next Checkup</h2>
<p>Most blood panels such as Lipid Profile and Fasting Glucose require 10–12 hours of overnight fasting (plain water is fine). You can easily book home sample collection from the Lab Tests section on Sehat Buddy.</p>`,
        featuredImage: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=700&h=450',
        category: 'Preventive Care',
        tags: ['Checkup', 'Wellness', 'Diagnostics'],
        speciality: specMap['General Physician'],
        isFeatured: true,
      },
    ];

    let artCreated = 0;
    let artUpdated = 0;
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
      } else {
        let changed = false;
        if (!existing.featuredImage && a.featuredImage) {
          existing.featuredImage = a.featuredImage;
          changed = true;
        }
        if (existing.content.length < a.content.length) {
          existing.content = a.content;
          changed = true;
        }
        if (changed) {
          await existing.save();
          artUpdated++;
        }
      }
    }
    console.log(`Health Content ready (${artCreated} newly created, ${artUpdated} updated).`);

    console.log('\nAll seed data populated successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedAll();
