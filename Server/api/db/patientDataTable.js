import pool from "../config/dbpool.js";

/* ---------------------- CREATE TABLE ---------------------- */

export const ensurePatientDataTable = async () => {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS patient_data (
        id SERIAL PRIMARY KEY,

        -- Personal Details
        patientName VARCHAR(50),
        age SMALLINT,
        gender VARCHAR(10) CHECK (gender IN ('Male','Female','Other')),
        nic VARCHAR(15),
        emergencyPhone VARCHAR(12),
        phone VARCHAR(12),
        bht INTEGER,
        clinicNo VARCHAR(20),
        phnNumber INTEGER UNIQUE,
        tpNo VARCHAR(12),

        -- Clinical features
        bleeding VARCHAR(5) CHECK (bleeding IN ('Yes','No')),
        alteredHabits VARCHAR(5) CHECK (alteredHabits IN ('Yes','No')),
        abdominalPain VARCHAR(5) CHECK (abdominalPain IN ('Yes','No')),
        obstruction VARCHAR(5) CHECK (obstruction IN ('Yes','No')),
        anaemia VARCHAR(5) CHECK (anaemia IN ('Yes','No')),
        lossOfAppetite VARCHAR(5) CHECK (lossOfAppetite IN ('Yes','No')),
        duration VARCHAR(20),
        dm BOOLEAN,
        dl BOOLEAN,
        htn BOOLEAN,
        familyHx VARCHAR(50),
        dre VARCHAR(50),

        -- Endoscopic findings
        colonoscopyFinding TEXT,
        synchronousTumor TEXT,
        synchronousPolyp TEXT,
        histologyLgie TEXT,

        -- CT findings
        ctComments TEXT,
        ctT VARCHAR(5),
        ctN VARCHAR(5),
        ctM VARCHAR(5),
        ctMassLocation TEXT,

        -- MRI findings
        mriPelvis TEXT,
        mriT VARCHAR(5),
        mriN VARCHAR(5),
        emvi VARCHAR(5) CHECK (emvi IN ('Yes','No')),
        crm VARCHAR(5) CHECK (crm IN ('Yes','No')),
        lateralNodes VARCHAR(5) CHECK (lateralNodes IN ('Yes','No')),

        -- Preop Investigations
        cea NUMERIC(5,1),
        hb NUMERIC(5,1),
        crp NUMERIC(5,1),
        albumin NUMERIC(5,1),

        -- Neoadjuvant Rx
        neoadjuvantCrt TEXT,
        neoadjuvantCt TEXT,
        startDate DATE,
        completionDate DATE,
        restaging TEXT,

        -- Bowel Preparation
        givenOrNot VARCHAR(5) CHECK (givenOrNot IN ('Yes','No')),
        bowelPreparation TEXT,
        oralAntibiotic VARCHAR(5) CHECK (oralAntibiotic IN ('Yes','No')),

        -- Surgical Details
        dateOfSx DATE,
        surgery TEXT,
        openLap TEXT,
        tumorLocation TEXT,
        imaLigation VARCHAR(5) CHECK (imaLigation IN ('Yes','No')),
        splenicFlexMobilization VARCHAR(5) CHECK (splenicFlexMobilization IN ('Yes','No')),
        anastomosisType TEXT,
        defunctioning TEXT,
        surgeryDuration SMALLINT,
        bloodLoss VARCHAR(20),
        otherSurgicalDetails TEXT,

        -- Postop Investigation
        postopHb NUMERIC(5,1),
        postopAlbumin NUMERIC(5,1),
        postopWCC TEXT,
        postopCRP NUMERIC(5,1),
        postopCreatinine NUMERIC(5,1),

        -- Tube Drains
        ngTubeRemoved VARCHAR(5) CHECK (ngTubeRemoved IN ('Yes','No')),
        ngTubeRemovalDate DATE,
        urinaryCatheterRemoved VARCHAR(5) CHECK (urinaryCatheterRemoved IN ('Yes','No')),
        urinaryCatheterRemovalDate DATE,
        drainsRemoved VARCHAR(5) CHECK (drainsRemoved IN ('Yes','No')),
        drainsRemovalDate DATE,

        -- Feeding
        commencingFeeds DATE,
        feedType VARCHAR(10) CHECK (feedType IN ('Oral','NG','TPN')),
        tpnStarted VARCHAR(5) CHECK (tpnStarted IN ('Yes','No')),

        -- Postop events
        anastomoticLeak VARCHAR(5) CHECK (anastomoticLeak IN ('Yes','No')),
        reoperation VARCHAR(5) CHECK (reoperation IN ('Yes','No')),
        woundInfection VARCHAR(5) CHECK (woundInfection IN ('Yes','No')),
        otherComplications TEXT,

        -- Discharge
        dayOfDischarge DATE,
        lengthOfStay SMALLINT,
        dischargeDestination VARCHAR(10),
        notes TEXT,

        -- Pathological details
        hb1 NUMERIC(5,1),
        albumin1 NUMERIC(5,1),
        crpD1_1 NUMERIC(5,1),
        crpD2_1 NUMERIC(5,1),
        crpD5_1 NUMERIC(5,1),
        catheter1 SMALLINT
      );
    `);

    console.log("patient_data table ready");
  } catch (error) {
    console.error("Error creating patient_data table:", error);
  }
};

/* ---------------------- INSERT FUNCTION ---------------------- */

const createPatientDataTable = async (patient) => {
  const query = `
    INSERT INTO patient_data (
      patientName, age, gender, nic, emergencyPhone, phone, bht, clinicNo,
      phnNumber, tpNo,
      bleeding, alteredHabits, abdominalPain, obstruction, anaemia,
      lossOfAppetite, duration, dm, dl, htn, familyHx, dre,
      colonoscopyFinding, synchronousTumor, synchronousPolyp, histologyLgie,
      ctComments, ctT, ctN, ctM, ctMassLocation,
      mriPelvis, mriT, mriN, emvi, crm, lateralNodes,
      cea, hb, crp, albumin,
      neoadjuvantCrt, neoadjuvantCt, startDate, completionDate, restaging,
      givenOrNot, bowelPreparation, oralAntibiotic,
      dateOfSx, surgery, openLap, tumorLocation, imaLigation,
      splenicFlexMobilization, anastomosisType, defunctioning,
      surgeryDuration, bloodLoss, otherSurgicalDetails,
      postopHb, postopAlbumin, postopWCC, postopCRP, postopCreatinine,
      ngTubeRemoved, ngTubeRemovalDate,
      urinaryCatheterRemoved, urinaryCatheterRemovalDate,
      drainsRemoved, drainsRemovalDate,
      commencingFeeds, feedType, tpnStarted,
      anastomoticLeak, reoperation, woundInfection, otherComplications,
      dayOfDischarge, lengthOfStay, dischargeDestination, notes,
      hb1, albumin1, crpD1_1, crpD2_1, crpD5_1, catheter1
    )
    VALUES (
      $1,$2,$3,$4,$5,$6,$7,$8,
      $9,$10,
      $11,$12,$13,$14,$15,$16,$17,$18,$19,$20,$21,$22,
      $23,$24,$25,$26,
      $27,$28,$29,$30,$31,
      $32,$33,$34,$35,$36,$37,
      $38,$39,$40,$41,
      $42,$43,$44,$45,$46,
      $47,$48,$49,
      $50,$51,$52,$53,$54,$55,$56,$57,
      $58,$59,$60,
      $61,$62,$63,$64,$65,
      $66,$67,
      $68,$69,
      $70,$71,
      $72,$73,$74,
      $75,$76,$77,$78,
      $79,$80,$81,$82,
      $83,$84,$85,$86,$87,$88
    )
    RETURNING *;
  `;

  const values = [
    patient.patientName,
    patient.age,
    patient.gender,
    patient.nic,
    patient.emergencyPhone,
    patient.phone,
    patient.bht,
    patient.clinicNo,
    patient.phnNumber,
    patient.tpNo,

    patient.bleeding,
    patient.alteredHabits,
    patient.abdominalPain,
    patient.obstruction,
    patient.anaemia,
    patient.lossOfAppetite,
    patient.duration,
    patient.dm,
    patient.dl,
    patient.htn,
    patient.familyHx,
    patient.dre,

    patient.colonoscopyFinding,
    patient.synchronousTumor,
    patient.synchronousPolyp,
    patient.histologyLgie,

    patient.ctComments,
    patient.ctT,
    patient.ctN,
    patient.ctM,
    patient.ctMassLocation,

    patient.mriPelvis,
    patient.mriT,
    patient.mriN,
    patient.emvi,
    patient.crm,
    patient.lateralNodes,

    patient.cea,
    patient.hb,
    patient.crp,
    patient.albumin,

    patient.neoadjuvantCrt,
    patient.neoadjuvantCt,
    patient.startDate,
    patient.completionDate,
    patient.restaging,

    patient.givenOrNot,
    patient.bowelPreparation,
    patient.oralAntibiotic,

    patient.dateOfSx,
    patient.surgery,
    patient.openLap,
    patient.tumorLocation,
    patient.imaLigation,
    patient.splenicFlexMobilization,
    patient.anastomosisType,
    patient.defunctioning,
    patient.surgeryDuration,
    patient.bloodLoss,
    patient.otherSurgicalDetails,

    patient.postopHb,
    patient.postopAlbumin,
    patient.postopWCC,
    patient.postopCRP,
    patient.postopCreatinine,

    patient.ngTubeRemoved,
    patient.ngTubeRemovalDate,

    patient.urinaryCatheterRemoved,
    urinaryCatheterRemovalDate,

    patient.drainsRemoved,
    patient.drainsRemovalDate,

    patient.commencingFeeds,
    patient.feedType,
    patient.tpnStarted,

    patient.anastomoticLeak,
    patient.reoperation,
    patient.woundInfection,
    patient.otherComplications,

    patient.dayOfDischarge,
    patient.lengthOfStay,
    patient.dischargeDestination,
    patient.notes,

    patient.hb1,
    patient.albumin1,
    patient.crpD1_1,
    patient.crpD2_1,
    patient.crpD5_1,
    patient.catheter1,
  ];

  const result = await pool.query(query, values);
  return result.rows[0];
};

export default createPatientDataTable;
