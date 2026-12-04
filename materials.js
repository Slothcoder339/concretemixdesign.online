const DRY_TYPE_LABELS = {
  "cm": "Cementitious Material (CM)",
  "aggregate": "Aggregate / Filler",
  "powder_adm": "Powdered Admixture"
};

const FIBER_TYPE_LABELS = {
  "synthetic": "Synthetic Micro / Macro Fiber",
  "glass": "AR-Glass Fiber",
  "pva": "PVA Fiber",
  "basalt": "Basalt Fiber",
  "steel": "Steel Fiber"
};

const ADM_TYPE_LABELS = {
  "air_entrainer": "Air Entrainer (AEA)",
  "foam_agent": "Foaming Agent (Cellular)",
  "superplasticizer": "Superplasticizer (PCE)",
  "water_reducer": "Mid/Low Water Reducer",
  "retarder": "Set Retarder / Stabilizer",
  "accelerator": "Accelerator",
  "polymer": "Polymer Modifier",
  "vma": "Viscosity Modifier (VMA)",
  "sra": "Shrinkage / Crack Reducer (SRA)"
};

// Dry Materials Database (CMs, Aggregates, Fillers, Powdered Admixtures)
const DRY_MATERIALS_DB = {
  // Cementitious & SCMs (cm)
  "type_i_ii_cement": { name: "Type I/II Portland Cement", type: "cm", sg: 3.15, is_cm: true, efficiency: 1.00, crush: 6000, absorption: 0.0, d50: 15.0, phi: 0.62 },
  "type_iii_cement": { name: "Type III High-Early Cement", type: "cm", sg: 3.15, is_cm: true, efficiency: 1.08, crush: 7000, absorption: 0.0, d50: 10.0, phi: 0.61 },
  "type_il_cement": { name: "Type IL Limestone Cement", type: "cm", sg: 3.12, is_cm: true, efficiency: 0.98, crush: 5800, absorption: 0.0, d50: 13.5, phi: 0.63 },
  "cts_komponent": { name: "CTS Komponent / Rapid Set", type: "cm", sg: 2.87, is_cm: true, efficiency: 1.05, crush: 6500, absorption: 0.0, d50: 12.0, phi: 0.62 },
  "csa_cement": { name: "CSA Cement (Calcium Sulfoaluminate)", type: "cm", sg: 2.98, is_cm: true, efficiency: 1.10, crush: 7200, absorption: 0.0, d50: 11.0, phi: 0.62 },
  "fondu_cac": { name: "Calcium Aluminate Cement (Fondu)", type: "cm", sg: 3.22, is_cm: true, efficiency: 1.15, crush: 8000, absorption: 0.0, d50: 14.0, phi: 0.62 },
  "ggbfs_slag": { name: "GGBFS Slag Grade 100/120", type: "cm", sg: 2.90, is_cm: true, efficiency: 0.88, crush: 5500, absorption: 0.0, d50: 11.5, phi: 0.63 },
  "metakaolin": { name: "Metakaolin (PowerPozz)", type: "cm", sg: 2.60, is_cm: true, efficiency: 1.35, crush: 8000, absorption: 0.5, d50: 1.8, phi: 0.58 },
  "silica_fume": { name: "Silica Fume (Force 10,000 / Elkem)", type: "cm", sg: 2.20, is_cm: true, efficiency: 1.45, crush: 9500, absorption: 1.0, d50: 0.15, phi: 0.55 },
  "fly_ash_f": { name: "Fly Ash (Class F)", type: "cm", sg: 2.45, is_cm: true, efficiency: 0.72, crush: 5000, absorption: 0.2, d50: 18.0, phi: 0.65 },
  "fly_ash_c": { name: "Fly Ash (Class C)", type: "cm", sg: 2.65, is_cm: true, efficiency: 0.85, crush: 5500, absorption: 0.2, d50: 16.0, phi: 0.65 },
  "pumice_pozzolan": { name: "Pumice Pozzolan (Hess VP-8)", type: "cm", sg: 2.35, is_cm: true, efficiency: 1.10, crush: 6000, absorption: 1.5, d50: 8.0, phi: 0.60 },
  "rice_husk_ash": { name: "Rice Husk Ash (Amorphous Silica)", type: "cm", sg: 2.10, is_cm: true, efficiency: 1.25, crush: 6200, absorption: 3.0, d50: 5.0, phi: 0.57 },

  // Aggregates, Microspheres & Fillers (aggregate)
  "3m_k1": { name: "3M Glass Bubbles K1", type: "aggregate", sg: 0.125, is_cm: false, crush: 250, absorption: 0.2, d50: 65.0, phi: 0.64 },
  "3m_k15": { name: "3M Glass Bubbles K15", type: "aggregate", sg: 0.15, is_cm: false, crush: 300, absorption: 0.2, d50: 60.0, phi: 0.64 },
  "3m_k20": { name: "3M Glass Bubbles K20", type: "aggregate", sg: 0.20, is_cm: false, crush: 500, absorption: 0.2, d50: 55.0, phi: 0.64 },
  "3m_k25": { name: "3M Glass Bubbles K25", type: "aggregate", sg: 0.25, is_cm: false, crush: 750, absorption: 0.2, d50: 55.0, phi: 0.64 },
  "3m_k37": { name: "3M Glass Bubbles K37", type: "aggregate", sg: 0.37, is_cm: false, crush: 3000, absorption: 0.1, d50: 45.0, phi: 0.64 },
  "3m_k46": { name: "3M Glass Bubbles K46", type: "aggregate", sg: 0.46, is_cm: false, crush: 6000, absorption: 0.1, d50: 40.0, phi: 0.64 },
  "3m_s15": { name: "3M Glass Bubbles S15", type: "aggregate", sg: 0.15, is_cm: false, crush: 300, absorption: 0.2, d50: 55.0, phi: 0.64 },
  "3m_s22": { name: "3M Glass Bubbles S22", type: "aggregate", sg: 0.22, is_cm: false, crush: 400, absorption: 0.2, d50: 35.0, phi: 0.64 },
  "3m_s32": { name: "3M Glass Bubbles S32", type: "aggregate", sg: 0.32, is_cm: false, crush: 2000, absorption: 0.1, d50: 40.0, phi: 0.64 },
  "3m_s38": { name: "3M Glass Bubbles S38", type: "aggregate", sg: 0.38, is_cm: false, crush: 4000, absorption: 0.1, d50: 40.0, phi: 0.64 },
  "3m_s60": { name: "3M Glass Bubbles S60", type: "aggregate", sg: 0.60, is_cm: false, crush: 10000, absorption: 0.1, d50: 30.0, phi: 0.64 },
  "3m_im16k": { name: "3M Glass Bubbles iM16K", type: "aggregate", sg: 0.46, is_cm: false, crush: 16000, absorption: 0.1, d50: 20.0, phi: 0.64 },
  "3m_im30k": { name: "3M Glass Bubbles iM30K", type: "aggregate", sg: 0.60, is_cm: false, crush: 28000, absorption: 0.1, d50: 16.0, phi: 0.64 },
  "poraver_01_03": { name: "Poraver 0.1 - 0.3mm", type: "aggregate", sg: 0.53, is_cm: false, crush: 580, absorption: 8.0, d50: 200.0, phi: 0.63 },
  "poraver_025_05": { name: "Poraver 0.25 - 0.5mm", type: "aggregate", sg: 0.50, is_cm: false, crush: 450, absorption: 8.5, d50: 375.0, phi: 0.63 },
  "poraver_05_1": { name: "Poraver 0.5 - 1.0mm", type: "aggregate", sg: 0.50, is_cm: false, crush: 300, absorption: 9.0, d50: 750.0, phi: 0.63 },
  "poraver_1_2": { name: "Poraver 1.0 - 2.0mm", type: "aggregate", sg: 0.35, is_cm: false, crush: 260, absorption: 10.0, d50: 1500.0, phi: 0.63 },
  "poraver_2_4": { name: "Poraver 2.0 - 4.0mm", type: "aggregate", sg: 0.32, is_cm: false, crush: 230, absorption: 10.5, d50: 3000.0, phi: 0.63 },
  "fgw_bubbles": { name: "Fiberglass Warehouse Bubbles", type: "aggregate", sg: 0.15, is_cm: false, crush: 250, absorption: 0.5, d50: 65.0, phi: 0.63 },
  "qcel_6014": { name: "Potters Q-CEL 6014", type: "aggregate", sg: 0.14, is_cm: false, crush: 250, absorption: 0.3, d50: 85.0, phi: 0.64 },
  "sphericel_110p8": { name: "Potters Sphericel 110P8", type: "aggregate", sg: 1.10, is_cm: false, crush: 10000, absorption: 0.1, d50: 12.0, phi: 0.64 },
  "cenospheres_std": { name: "Cenospheres (Standard)", type: "aggregate", sg: 0.85, is_cm: false, crush: 2000, absorption: 2.0, d50: 110.0, phi: 0.65 },
  "cenospheres_white": { name: "White High-Strength Cenospheres", type: "aggregate", sg: 0.92, is_cm: false, crush: 3500, absorption: 1.5, d50: 95.0, phi: 0.65 },
  "fillite_300": { name: "Fillite 300 Hollow Spheres", type: "aggregate", sg: 0.70, is_cm: false, crush: 1500, absorption: 2.5, d50: 130.0, phi: 0.65 },
  "fillite_500": { name: "Fillite 500 Fine Spheres", type: "aggregate", sg: 0.75, is_cm: false, crush: 2000, absorption: 2.0, d50: 180.0, phi: 0.65 },
  "expanded_perlite": { name: "Expanded Perlite (Coarse)", type: "aggregate", sg: 0.15, is_cm: false, crush: 100, absorption: 22.0, d50: 1800.0, phi: 0.58 },
  "vermiculite": { name: "Exfoliated Vermiculite", type: "aggregate", sg: 0.13, is_cm: false, crush: 50, absorption: 28.0, d50: 2200.0, phi: 0.52 },
  "eps_beads": { name: "EPS Micro-beads (Neopor)", type: "aggregate", sg: 0.025, is_cm: false, crush: 15, absorption: 1.0, d50: 2500.0, phi: 0.64 },
  "masonry_sand": { name: "Concrete Masonry Sand", type: "aggregate", sg: 2.65, is_cm: false, crush: 8000, absorption: 1.2, d50: 600.0, phi: 0.66 },
  "silica_sand_3050": { name: "Silica Sand (30/50 mesh)", type: "aggregate", sg: 2.65, is_cm: false, crush: 8500, absorption: 0.5, d50: 420.0, phi: 0.65 },
  "quartz_flour_200": { name: "Quartz Flour (200 mesh)", type: "aggregate", sg: 2.65, is_cm: false, crush: 9000, absorption: 0.3, d50: 45.0, phi: 0.62 },
  "expanded_shale": { name: "Expanded Shale / Clay Aggregate", type: "aggregate", sg: 1.45, is_cm: false, crush: 2200, absorption: 12.0, d50: 3500.0, phi: 0.60 },
  "pumice_coarse": { name: "Coarse Pumice Aggregate", type: "aggregate", sg: 1.20, is_cm: false, crush: 1200, absorption: 18.0, d50: 3200.0, phi: 0.58 },

  // Powdered Admixtures (powder_adm)
  "br_water_reducer_310": { name: "Buddy Rhodes WR 310 (PCE Powder)", type: "powder_adm", sg: 1.25, is_cm: false, crush: 10000, absorption: 0.0, d50: 40.0, phi: 0.60 },
  "citric_acid_powder": { name: "Citric Acid (Retarder Powder)", type: "powder_adm", sg: 1.66, is_cm: false, crush: 10000, absorption: 0.0, d50: 80.0, phi: 0.60 },
  "elotex_vae_powder": { name: "Elotex VAE Polymer Powder", type: "powder_adm", sg: 1.15, is_cm: false, crush: 10000, absorption: 0.0, d50: 60.0, phi: 0.60 },
  "calcium_formate_powder": { name: "Calcium Formate (Accelerator Powder)", type: "powder_adm", sg: 2.02, is_cm: false, crush: 10000, absorption: 0.0, d50: 90.0, phi: 0.60 },
  "sodium_gluconate_powder": { name: "Sodium Gluconate (Retarder Powder)", type: "powder_adm", sg: 1.76, is_cm: false, crush: 10000, absorption: 0.0, d50: 85.0, phi: 0.60 },
  "welan_gum_powder": { name: "Welan Gum (VMA Powder)", type: "powder_adm", sg: 1.50, is_cm: false, crush: 10000, absorption: 0.0, d50: 50.0, phi: 0.58 }
};

// Dedicated Fibers Database (dosed by % Volume or lbs/yd3)
const FIBERS_DB = {
  "poly_micro_fiber": { name: "Polypropylene Micro-Fiber 1/2\"", type: "synthetic", sg: 0.91, strength_factor: 1.02, default_unit: "pct_vol", default_dose: 0.15 },
  "poly_fibers_general": { name: "Polypropylene Monofilament Fibers", type: "synthetic", sg: 0.91, strength_factor: 1.03, default_unit: "lbs_yd3", default_dose: 1.5 },
  "forta_ferro": { name: "Forta-Ferro Macro Synthetic Fiber", type: "synthetic", sg: 0.91, strength_factor: 1.05, default_unit: "lbs_yd3", default_dose: 3.0 },
  "grace_strUX_90_40": { name: "GCP STRUX 90/40 Macro Fiber", type: "synthetic", sg: 0.92, strength_factor: 1.06, default_unit: "lbs_yd3", default_dose: 4.0 },
  "cem_fil_anticrak": { name: "Cem-FIL Anti-Crak HD/HP AR-Glass", type: "glass", sg: 2.68, strength_factor: 1.15, default_unit: "pct_vol", default_dose: 0.75 },
  "ar_glass_general": { name: "AR-Glass Chopped Fibers (General)", type: "glass", sg: 2.68, strength_factor: 1.13, default_unit: "pct_vol", default_dose: 0.75 },
  "ar_glass_12mm": { name: "AR-Glass Chopped Strands (12mm)", type: "glass", sg: 2.68, strength_factor: 1.12, default_unit: "pct_vol", default_dose: 0.75 },
  "ar_glass_19mm": { name: "AR-Glass Chopped Strands (19mm)", type: "glass", sg: 2.68, strength_factor: 1.14, default_unit: "pct_vol", default_dose: 1.00 },
  "pva_fibers_general": { name: "PVA High-Tenacity Fibers", type: "pva", sg: 1.30, strength_factor: 1.17, default_unit: "pct_vol", default_dose: 0.75 },
  "pva_recs15": { name: "Kuraray PVA Fibers RECS15 (8mm)", type: "pva", sg: 1.30, strength_factor: 1.18, default_unit: "pct_vol", default_dose: 1.00 },
  "pva_recs100": { name: "Kuraray PVA Fibers RECS100 (12mm)", type: "pva", sg: 1.30, strength_factor: 1.16, default_unit: "pct_vol", default_dose: 0.75 },
  "basalt_fibers_12": { name: "Chopped Basalt Fibers (12mm)", type: "basalt", sg: 2.70, strength_factor: 1.15, default_unit: "pct_vol", default_dose: 0.50 },
  "steel_fibers_micro": { name: "Dramix OL 13/.20 Micro Steel Fibers", type: "steel", sg: 7.85, strength_factor: 1.25, default_unit: "pct_vol", default_dose: 1.50 },
  "steel_fibers_hooked": { name: "Dramix 3D 65/35 Hooked Steel Fibers", type: "steel", sg: 7.85, strength_factor: 1.20, default_unit: "lbs_yd3", default_dose: 40.0 }
};

// Multi-Brand Chemical Admixtures Database
const ADMIXTURES_DB = {
  "masterair_ae_90": { name: "MasterAir AE 90 (Master Builders)", type: "air_entrainer", sg: 1.01, solids: 12.0, default_unit: "floz_cwt", default_dose: 1.0 },
  "sika_aer": { name: "Sika AER (Sika Air-Entrainer)", type: "air_entrainer", sg: 1.01, solids: 10.0, default_unit: "floz_cwt", default_dose: 0.8 },
  "gcp_daravair_1000": { name: "Daravair 1000 (GCP Applied Tech)", type: "air_entrainer", sg: 1.02, solids: 14.0, default_unit: "floz_cwt", default_dose: 1.2 },
  "euclid_air_mix": { name: "Air-Mix (Euclid Chemical)", type: "air_entrainer", sg: 1.01, solids: 11.0, default_unit: "floz_cwt", default_dose: 1.0 },
  "cellular_foam_agent": { name: "Pre-Formed Foam Concentrate (Cellular)", type: "foam_agent", sg: 1.02, solids: 15.0, default_unit: "floz_cwt", default_dose: 4.0 },
  "masterglenium_7500": { name: "MasterGlenium 7500 (MBCC PCE)", type: "superplasticizer", sg: 1.08, solids: 40.0, default_unit: "floz_cwt", default_dose: 6.0 },
  "masterglenium_7920": { name: "MasterGlenium 7920 (MBCC High-Range PCE)", type: "superplasticizer", sg: 1.06, solids: 35.0, default_unit: "floz_cwt", default_dose: 6.0 },
  "sikavisccrete_2100": { name: "SikaViscoCrete 2100 (Sika PCE)", type: "superplasticizer", sg: 1.08, solids: 35.0, default_unit: "floz_cwt", default_dose: 5.0 },
  "gcp_adva_198": { name: "ADVA 198 (GCP Applied Tech PCE)", type: "superplasticizer", sg: 1.06, solids: 32.0, default_unit: "floz_cwt", default_dose: 5.5 },
  "euclid_plastol_6400": { name: "Plastol 6400 (Euclid Chemical PCE)", type: "superplasticizer", sg: 1.07, solids: 34.0, default_unit: "floz_cwt", default_dose: 6.0 },
  "br_water_reducer_310_adm": { name: "Buddy Rhodes WR 310 (PCE Powder)", type: "superplasticizer", sg: 1.25, solids: 100.0, default_unit: "pct_cwt", default_dose: 0.25 },
  "masterpolyheed_997": { name: "MasterPolyHeed 997 (Mid-Range)", type: "water_reducer", sg: 1.05, solids: 28.0, default_unit: "floz_cwt", default_dose: 5.0 },
  "sikaplast_200": { name: "SikaPlast 200 (Mid-Range WR)", type: "water_reducer", sg: 1.05, solids: 25.0, default_unit: "floz_cwt", default_dose: 4.5 },
  "masterset_delvo": { name: "MasterSet DELVO (Stabilizer)", type: "retarder", sg: 1.16, solids: 30.0, default_unit: "floz_cwt", default_dose: 3.0 },
  "sika_retarder": { name: "Sika Retarder 25", type: "retarder", sg: 1.15, solids: 28.0, default_unit: "floz_cwt", default_dose: 2.5 },
  "citric_acid_liquid": { name: "Citric Acid Solution (10%)", type: "retarder", sg: 1.05, solids: 10.0, default_unit: "pct_cwt", default_dose: 0.10 },
  "masterset_ac_534": { name: "MasterSet AC 534 (Non-Chloride)", type: "accelerator", sg: 1.30, solids: 45.0, default_unit: "floz_cwt", default_dose: 12.0 },
  "sikaset_nc": { name: "SikaSet NC (Accelerator)", type: "accelerator", sg: 1.28, solids: 42.0, default_unit: "floz_cwt", default_dose: 10.0 },
  "forton_vf_774": { name: "Forton VF-774 Polymer (Acrylic Liquid)", type: "polymer", sg: 1.06, solids: 51.0, default_unit: "pct_cwt", default_dose: 6.0 },
  "sikalatex_r": { name: "SikaLatex R (Acrylic Bonding Liquid)", type: "polymer", sg: 1.04, solids: 47.0, default_unit: "pct_cwt", default_dose: 5.0 },
  "mastermatrix_33": { name: "MasterMatrix 33 (VMA)", type: "vma", sg: 1.01, solids: 15.0, default_unit: "floz_cwt", default_dose: 4.0 },
  "mastermatrix_vma_362": { name: "MasterMatrix VMA 362 (MBCC VMA)", type: "vma", sg: 1.01, solids: 15.0, default_unit: "floz_cwt", default_dose: 4.0 },
  "sika_stabilizer_4r": { name: "Sika Stabilizer 4R (VMA)", type: "vma", sg: 1.02, solids: 18.0, default_unit: "floz_cwt", default_dose: 3.5 },
  "masterlife_cra_007": { name: "MasterLife CRA 007 (Crack-Reducing SRA)", type: "sra", sg: 0.95, solids: 100.0, default_unit: "floz_cwt", default_dose: 16.0 },
  "sra_standard": { name: "Shrinkage Reducing Admixture (SRA)", type: "sra", sg: 0.96, solids: 100.0, default_unit: "pct_cwt", default_dose: 1.5 }
};
