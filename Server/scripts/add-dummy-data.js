import pool from "../api/config/dbpool.js";
import { create_patient } from "../api/models/PatientModel.js";
import dotenv from "dotenv";
dotenv.config();

// Helper function to get random date
const randomDate = (start, end) => {
  const startDate = new Date(start);
  const endDate = new Date(end);
  const randomTime = startDate.getTime() + Math.random() * (endDate.getTime() - startDate.getTime());
  return new Date(randomTime).toISOString().split('T')[0];
};

// Helper function to get date X days from now
const daysFromNow = (days) => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString().split('T')[0];
};

async function addDummyData() {
  try {
    console.log("🔧 Adding dummy data to all tables...\n");

    // Get user IDs for export approvals
    const usersResult = await pool.query("SELECT id, role FROM users ORDER BY id");
    const users = usersResult.rows;
    const doctorUser = users.find(u => u.role === 'Doctor');
    const adminUser = users.find(u => u.role === 'Admin');
    const patientUser = users.find(u => u.role === 'Patient');

    // 1. Add dummy data to patient_data table
    console.log("📋 Adding patients to patient_data table...");
    const patientData = [
      {
        patientName: "Kamal Perera",
        age: 45,
        gender: "Male",
        nic: "123456789V",
        emergencyPhone: "0771234567",
        phone: "0712345678",
        bht: 1001,
        clinicNo: "CL001",
        phnNumber: 10001,
        tpNo: "0771111111",
        bleeding: "Yes",
        alteredHabits: "Yes",
        abdominalPain: "Yes",
        obstruction: "No",
        anaemia: "Yes",
        lossOfAppetite: "Yes",
        duration: "3 months",
        dm: true,
        dl: false,
        htn: true,
        familyHx: "Father had colon cancer",
        dre: "Normal",
        colonoscopyFinding: "Mass in sigmoid colon",
        ctT: "T3",
        ctN: "N1",
        ctM: "M0",
        cea: 15.5,
        hb: 10.2,
        crp: 25.3,
        albumin: 3.5,
        dateOfSx: daysFromNow(-30),
        surgery: "Laparoscopic Anterior Resection",
        openLap: "Laparoscopic",
        tumorLocation: "Sigmoid colon",
        imaLigation: "Yes",
        anastomosisType: "Stapled",
        surgeryDuration: 180,
        bloodLoss: "200ml",
        postopHb: 9.8,
        postopAlbumin: 3.2,
        postopCRP: 45.2,
        ngTubeRemoved: "Yes",
        ngTubeRemovalDate: daysFromNow(-28),
        urinaryCatheterRemoved: "Yes",
        urinaryCatheterRemovalDate: daysFromNow(-27),
        drainsRemoved: "Yes",
        drainsRemovalDate: daysFromNow(-25),
        commencingFeeds: daysFromNow(-28),
        feedType: "Oral",
        anastomoticLeak: "No",
        reoperation: "No",
        woundInfection: "No",
        dayOfDischarge: daysFromNow(-20),
        lengthOfStay: 10,
        dischargeDestination: "Home",
        notes: "Patient recovered well post-surgery"
      },
      {
        patientName: "Nimali Fernando",
        age: 52,
        gender: "Female",
        nic: "987654321V",
        emergencyPhone: "0772222222",
        phone: "0722222222",
        bht: 1002,
        clinicNo: "CL002",
        phnNumber: 10002,
        bleeding: "Yes",
        alteredHabits: "No",
        abdominalPain: "Yes",
        obstruction: "No",
        anaemia: "No",
        lossOfAppetite: "Yes",
        duration: "2 months",
        dm: false,
        dl: true,
        htn: false,
        colonoscopyFinding: "Polyp in ascending colon",
        ctT: "T2",
        ctN: "N0",
        ctM: "M0",
        cea: 8.2,
        hb: 12.5,
        crp: 12.1,
        albumin: 4.0,
        dateOfSx: daysFromNow(-15),
        surgery: "Right Hemicolectomy",
        openLap: "Open",
        tumorLocation: "Ascending colon",
        surgeryDuration: 240,
        bloodLoss: "350ml",
        postopHb: 11.8,
        postopAlbumin: 3.8,
        postopCRP: 28.5,
        ngTubeRemoved: "Yes",
        ngTubeRemovalDate: daysFromNow(-13),
        urinaryCatheterRemoved: "Yes",
        urinaryCatheterRemovalDate: daysFromNow(-12),
        drainsRemoved: "Yes",
        drainsRemovalDate: daysFromNow(-10),
        commencingFeeds: daysFromNow(-13),
        feedType: "Oral",
        anastomoticLeak: "No",
        reoperation: "No",
        woundInfection: "Yes",
        dayOfDischarge: daysFromNow(-8),
        lengthOfStay: 7,
        dischargeDestination: "Home"
      },
      {
        patientName: "Sunil Jayasuriya",
        age: 38,
        gender: "Male",
        nic: "456789123V",
        emergencyPhone: "0773333333",
        phone: "0733333333",
        bht: 1003,
        clinicNo: "CL003",
        phnNumber: 10003,
        bleeding: "No",
        alteredHabits: "Yes",
        abdominalPain: "Yes",
        obstruction: "Yes",
        anaemia: "Yes",
        lossOfAppetite: "Yes",
        duration: "1 month",
        dm: false,
        dl: false,
        htn: false,
        colonoscopyFinding: "Obstructing mass in descending colon",
        ctT: "T4",
        ctN: "N2",
        ctM: "M0",
        cea: 45.8,
        hb: 8.5,
        crp: 65.2,
        albumin: 2.8,
        neoadjuvantCrt: "FOLFOX regimen",
        startDate: daysFromNow(-60),
        completionDate: daysFromNow(-20),
        dateOfSx: daysFromNow(-5),
        surgery: "Left Hemicolectomy with Colostomy",
        openLap: "Open",
        tumorLocation: "Descending colon",
        surgeryDuration: 300,
        bloodLoss: "500ml",
        defunctioning: "Temporary colostomy",
        postopHb: 8.2,
        postopAlbumin: 2.5,
        postopCRP: 85.3,
        ngTubeRemoved: "No",
        urinaryCatheterRemoved: "Yes",
        urinaryCatheterRemovalDate: daysFromNow(-3),
        drainsRemoved: "No",
        commencingFeeds: daysFromNow(-2),
        feedType: "NG",
        tpnStarted: "Yes",
        anastomoticLeak: "No",
        reoperation: "No",
        woundInfection: "No",
        dayOfDischarge: null,
        lengthOfStay: null,
        notes: "Patient still in recovery, colostomy functioning well"
      },
      {
        patientName: "Priya Wickramasinghe",
        age: 61,
        gender: "Female",
        nic: "789123456V",
        emergencyPhone: "0774444444",
        phone: "0744444444",
        bht: 1004,
        clinicNo: "CL004",
        phnNumber: 10004,
        bleeding: "Yes",
        alteredHabits: "Yes",
        abdominalPain: "No",
        obstruction: "No",
        anaemia: "Yes",
        lossOfAppetite: "No",
        duration: "6 months",
        dm: true,
        dl: true,
        htn: true,
        colonoscopyFinding: "Tumor in rectum",
        mriT: "T3",
        mriN: "N1",
        emvi: "Yes",
        crm: "No",
        cea: 22.5,
        hb: 9.8,
        crp: 35.6,
        albumin: 3.2,
        neoadjuvantCrt: "Long course chemoradiotherapy",
        startDate: daysFromNow(-90),
        completionDate: daysFromNow(-30),
        restaging: "Partial response",
        dateOfSx: null,
        notes: "Awaiting surgery after neoadjuvant therapy"
      },
      {
        patientName: "Dilshan Silva",
        age: 55,
        gender: "Male",
        nic: "321654987V",
        emergencyPhone: "0775555555",
        phone: "0755555555",
        bht: 1005,
        clinicNo: "CL005",
        phnNumber: 10005,
        bleeding: "No",
        alteredHabits: "Yes",
        abdominalPain: "Yes",
        obstruction: "No",
        anaemia: "No",
        lossOfAppetite: "Yes",
        duration: "4 months",
        dm: false,
        dl: false,
        htn: true,
        colonoscopyFinding: "Large polyp in transverse colon",
        ctT: "T1",
        ctN: "N0",
        ctM: "M0",
        cea: 5.2,
        hb: 13.2,
        crp: 8.5,
        albumin: 4.2,
        dateOfSx: null,
        notes: "Pre-operative assessment pending"
      }
    ];

    let patientCount = 0;
    for (const patient of patientData) {
      try {
        // Convert camelCase to lowercase to match database column names
        const dbPatient = {};
        Object.keys(patient).forEach(key => {
          // Convert camelCase to lowercase (e.g., patientName -> patientname)
          const dbKey = key.replace(/([A-Z])/g, (match) => match.toLowerCase());
          dbPatient[dbKey] = patient[key];
        });
        
        await create_patient(dbPatient);
        patientCount++;
        console.log(`   ✅ Added patient: ${patient.patientName}`);
      } catch (error) {
        if (error.code === '23505') { // Unique constraint violation
          console.log(`   ⏭️  Patient ${patient.patientName} (PHN: ${patient.phnNumber}) already exists, skipping...`);
        } else {
          console.log(`   ❌ Error adding ${patient.patientName}: ${error.message}`);
        }
      }
    }
    console.log(`   📊 Added ${patientCount} patients to patient_data\n`);

    // 2. Add dummy data to patients table (simple table)
    console.log("📋 Adding patients to patients table...");
    const simplePatients = [
      { name: "Rohan Mendis", dob: "1980-05-15" },
      { name: "Samanthi Gunasekara", dob: "1975-08-22" },
      { name: "Chaminda Bandara", dob: "1990-03-10" }
    ];

    let simplePatientCount = 0;
    for (const patient of simplePatients) {
      try {
        await pool.query("INSERT INTO patients (name, dob) VALUES ($1, $2)", [patient.name, patient.dob]);
        simplePatientCount++;
        console.log(`   ✅ Added: ${patient.name}`);
      } catch (error) {
        console.log(`   ⏭️  Patient ${patient.name} might already exist, skipping...`);
      }
    }
    console.log(`   📊 Added ${simplePatientCount} patients to patients table\n`);

    // 3. Add dummy data to surgeries table
    console.log("📋 Adding surgeries to surgeries table...");
    const surgeries = [
      { patient_id: 1, surgeon: "Dr. John Smith", scheduled_at: daysFromNow(7) + " 09:00:00" },
      { patient_id: 2, surgeon: "Dr. Sarah Williams", scheduled_at: daysFromNow(10) + " 14:00:00" },
      { patient_id: 3, surgeon: "Dr. John Smith", scheduled_at: daysFromNow(14) + " 11:00:00" },
      { patient_id: null, surgeon: "Dr. Michael Brown", scheduled_at: daysFromNow(20) + " 08:00:00" }
    ];

    let surgeryCount = 0;
    for (const surgery of surgeries) {
      try {
        await pool.query(
          "INSERT INTO surgeries (patient_id, surgeon, scheduled_at) VALUES ($1, $2, $3)",
          [surgery.patient_id, surgery.surgeon, surgery.scheduled_at]
        );
        surgeryCount++;
        console.log(`   ✅ Added surgery scheduled for ${surgery.scheduled_at}`);
      } catch (error) {
        console.log(`   ⏭️  Surgery might already exist, skipping...`);
      }
    }
    console.log(`   📊 Added ${surgeryCount} surgeries to surgeries table\n`);

    // 4. Add dummy export approval requests
    console.log("📋 Adding export approval requests...");
    if (patientUser && doctorUser && adminUser) {
      const exportRequests = [
        {
          requested_by: patientUser.id,
          filters: { status: "Post-Op", gender: "Male" },
          selected_fields: ["patientname", "age", "gender", "dateofsx", "surgery"],
          anonymize: false,
          format: "CSV",
          status: "pending"
        },
        {
          requested_by: patientUser.id,
          filters: { ageMin: 40, ageMax: 60 },
          selected_fields: ["patientname", "age", "bht", "phone", "phnnumber"],
          anonymize: true,
          format: "JSON",
          status: "pending",
          doctor_approved: true,
          doctor_approved_by: doctorUser.id,
          doctor_approved_at: new Date().toISOString()
        }
      ];

      let exportCount = 0;
      for (const request of exportRequests) {
        try {
          await pool.query(`
            INSERT INTO export_approvals (
              requested_by, filters, selected_fields, anonymize, format, status,
              doctor_approved, doctor_approved_by, doctor_approved_at
            ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
          `, [
            request.requested_by,
            JSON.stringify(request.filters),
            JSON.stringify(request.selected_fields),
            request.anonymize,
            request.format,
            request.status,
            request.doctor_approved || false,
            request.doctor_approved_by || null,
            request.doctor_approved_at || null
          ]);
          exportCount++;
          console.log(`   ✅ Added export request (${request.format}, anonymize: ${request.anonymize})`);
        } catch (error) {
          console.log(`   ⏭️  Export request might already exist, skipping...`);
        }
      }
      console.log(`   📊 Added ${exportCount} export requests\n`);
    } else {
      console.log("   ⚠️  Cannot add export requests - missing required users\n");
    }

    // Summary
    const patientDataCount = await pool.query("SELECT COUNT(*) FROM patient_data");
    const patientsCount = await pool.query("SELECT COUNT(*) FROM patients");
    const surgeriesCount = await pool.query("SELECT COUNT(*) FROM surgeries");
    const exportCount = await pool.query("SELECT COUNT(*) FROM export_approvals");

    console.log("✅ Dummy data insertion complete!\n");
    console.log("📊 Database Summary:");
    console.log(`   patient_data: ${patientDataCount.rows[0].count} records`);
    console.log(`   patients: ${patientsCount.rows[0].count} records`);
    console.log(`   surgeries: ${surgeriesCount.rows[0].count} records`);
    console.log(`   export_approvals: ${exportCount.rows[0].count} records`);

    await pool.end();
    process.exit(0);
  } catch (error) {
    console.error("❌ Error adding dummy data:", error.message);
    console.error(error);
    process.exit(1);
  }
}

addDummyData();

