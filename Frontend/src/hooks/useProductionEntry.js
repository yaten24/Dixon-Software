import { useState } from "react";
import machineData from "../data/machinesData";

const useProductionEntry = () => {
  /* =========================================
     DEFAULT HELPERS
  ========================================= */

  const getDefaultRejectReasons = () => [
    { reason: "Short Moulding", qty: "", custom: false },
    { reason: "Silver Mark", qty: "", custom: false },
    { reason: "Black Spot", qty: "", custom: false },
    { reason: "Colour Change", qty: "", custom: false },
    { reason: "Colour Variation", qty: "", custom: false },
    { reason: "Warpage", qty: "", custom: false },
    { reason: "Flow Mark", qty: "", custom: false },
    { reason: "Cut Mark", qty: "", custom: false },
    { reason: "Shrinkage", qty: "", custom: false },
    { reason: "Missing", qty: "", custom: false },
    { reason: "Burn Mark", qty: "", custom: false },
    { reason: "Weld Line", qty: "", custom: false },
  ];

  const getDefaultMouldRejectReasons = () => [
    { reason: "Short Moulding", qty: "", custom: false },
    { reason: "Silver Mark", qty: "", custom: false },
    { reason: "Black Spot", qty: "", custom: false },
    { reason: "Colour Change", qty: "", custom: false },
    { reason: "Colour Variation", qty: "", custom: false },
    { reason: "Warpage", qty: "", custom: false },
    { reason: "Flow Mark", qty: "", custom: false },
    { reason: "Cut Mark", qty: "", custom: false },
    { reason: "Shrinkage", qty: "", custom: false },
    { reason: "Missing", qty: "", custom: false },
    { reason: "Burn Mark", qty: "", custom: false },
    { reason: "Weld Line", qty: "", custom: false },
  ];

  const getDefaultLossReasons = () => [
    {
      reason: "",
      minutes: "",
    },
  ];

  const getInitialFormState = () => ({
    date: new Date().toISOString().split("T")[0],

    hall: "",
    shift: "",
    timeSlot: "",

    operatorId: "",

    part: "",

    standardCycleTime: "",
    actualCycleTime: "",

    target: "",
    actual: "",
    reject: "",

    remarks: "",

    mouldPart: "",

    mouldStandardCycleTime: "",
    mouldActualCycleTime: "",

    mouldTarget: "",
    mouldActual: "",

    mouldReject: "",
  });

  /* =========================================
     MAIN STATES
  ========================================= */

  const [entries, setEntries] = useState([]);

  const [setupComplete, setSetupComplete] =
    useState(false);

  const [currentMachineIndex, setCurrentMachineIndex] =
    useState(0);

  const [machineEntries, setMachineEntries] =
    useState({});

  const [showMouldSection, setShowMouldSection] =
    useState(false);

  const [formData, setFormData] =
    useState(getInitialFormState());

  const [rejectReasons, setRejectReasons] =
    useState(getDefaultRejectReasons());

  const [
    mouldRejectReasons,
    setMouldRejectReasons,
  ] = useState(
    getDefaultMouldRejectReasons()
  );

  const [lossReasons, setLossReasons] =
    useState(getDefaultLossReasons());

  /* =========================================
     OPTIONS
  ========================================= */

  const rejectReasonOptions = [
    "Short Moulding",
    "Silver Mark",
    "Black Spot",
    "Colour Change",
    "Colour Variation",
    "Warpage",
    "Flow Mark",
    "Cut Mark",
    "Shrinkage",
    "Missing",
    "Burn Mark",
    "Weld Line",
  ];

  const lossTimeReasonOptions = [
    "Breakdown - Machine Breakdown",
    "Breakdown - Mould Breakdown",
    "Breakdown - Process Trouble",
    "Setup Adjustment - Mould Change",
    "Tool Change - Mould Polishing Cleaning",
    "Tool Change - Nozzle Change",
    "Tool Change - Insert Ejector Pin Slider Pin Spring Coupler Copper Electrode Change",
    "Start-up Loss - Shift Start Delay",
    "Minor Stoppages - Under 10 Min",
    "Speed Loss - Unskilled Manpower Actual Speed Low",
    "Defect Rework Loss",
    "Schedule Down Time - Planned Stoppage",
    "Management Loss - No Manpower",
    "Management Loss - No Power",
    "Management Loss - Raw Material Shortage",
    "Management Loss - Conveyor Stop",
    "Management Loss - Bin Trolly Short",
    "Operating Motion Loss",
    "Other",
  ];

  const shiftATimes = [
    "08:00 - 09:00",
    "09:00 - 10:00",
    "10:00 - 11:00",
    "11:00 - 12:00",
    "12:00 - 13:00",
    "13:00 - 14:00",
    "14:00 - 15:00",
    "15:00 - 16:00",
    "16:00 - 17:00",
    "17:00 - 18:00",
    "18:00 - 19:00",
    "19:00 - 20:00",
  ];

  const shiftBTimes = [
    "20:00 - 21:00",
    "21:00 - 22:00",
    "22:00 - 23:00",
    "23:00 - 00:00",
    "00:00 - 01:00",
    "01:00 - 02:00",
    "02:00 - 03:00",
    "03:00 - 04:00",
    "04:00 - 05:00",
    "05:00 - 06:00",
    "06:00 - 07:00",
    "07:00 - 08:00",
  ];

  /* =========================================
     RESET MACHINE FORM
  ========================================= */

  const resetMachineForm = () => {
    setFormData((prev) => ({
      ...getInitialFormState(),
      hall: prev.hall,
      shift: prev.shift,
      timeSlot: prev.timeSlot,
      date: prev.date,
    }));

    setRejectReasons(
      getDefaultRejectReasons()
    );

    setMouldRejectReasons(
      getDefaultMouldRejectReasons()
    );

    setLossReasons(
      getDefaultLossReasons()
    );

    setShowMouldSection(false);
  };
    /* =========================================
     DERIVED DATA
  ========================================= */

  const filteredMachines = machineData.filter(
    (machine) =>
      machine.hall?.trim().toLowerCase() ===
      formData.hall?.trim().toLowerCase()
  );

  const currentMachine =
    filteredMachines[currentMachineIndex] || null;

  const progress =
    filteredMachines.length > 0
      ? (
          ((currentMachineIndex + 1) /
            filteredMachines.length) *
          100
        ).toFixed(0)
      : 0;

  const efficiency =
    Number(formData.target) > 0
      ? (
          (Number(formData.actual) /
            Number(formData.target)) *
          100
        ).toFixed(2)
      : 0;

  const totalRejectQty = rejectReasons.reduce(
    (sum, item) =>
      sum + Number(item.qty || 0),
    0
  );

  const totalMouldRejectQty =
    mouldRejectReasons.reduce(
      (sum, item) =>
        sum + Number(item.qty || 0),
      0
    );

  const totalLossMinutes =
    lossReasons.reduce(
      (sum, item) =>
        sum + Number(item.minutes || 0),
      0
    );

  /* =========================================
     HANDLERS
  ========================================= */

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleHallChange = (e) => {
    const selectedHall = e.target.value;

    setFormData((prev) => ({
      ...prev,
      hall: selectedHall,
    }));

    setCurrentMachineIndex(0);

    resetMachineForm();
  };

  const handleShiftChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      shift: e.target.value,
      timeSlot: "",
    }));
  };

  const handleMouldToggle = (e) => {
    setShowMouldSection(
      e.target.checked
    );
  };

  /* =========================================
     REJECT FUNCTIONS
  ========================================= */

  const updateRejectReason = (
    index,
    field,
    value
  ) => {
    setRejectReasons((prev) => {
      const updated = [...prev];

      updated[index][field] = value;

      return updated;
    });
  };

  const addCustomRejectReason = () => {
    setRejectReasons((prev) => [
      ...prev,
      {
        reason: "",
        qty: "",
        custom: true,
      },
    ]);
  };

  const removeCustomRejectReason = (
    index
  ) => {
    setRejectReasons((prev) =>
      prev.filter((_, i) => i !== index)
    );
  };

  /* =========================================
     MOULD REJECT FUNCTIONS
  ========================================= */

  const addMouldRejectReason = () => {
    setMouldRejectReasons((prev) => [
      ...prev,
      {
        reason: "",
        qty: "",
      },
    ]);
  };

  const removeMouldRejectReason = (
    index
  ) => {
    setMouldRejectReasons((prev) =>
      prev.filter((_, i) => i !== index)
    );
  };

  const updateMouldRejectReason = (
    index,
    field,
    value
  ) => {
    setMouldRejectReasons((prev) => {
      const updated = [...prev];

      updated[index][field] = value;

      return updated;
    });
  };

  const addCustomMouldRejectReason =
    () => {
      setMouldRejectReasons((prev) => [
        ...prev,
        {
          reason: "",
          qty: "",
          custom: true,
        },
      ]);
    };

  const removeCustomMouldRejectReason =
    (index) => {
      setMouldRejectReasons((prev) =>
        prev.filter(
          (_, i) => i !== index
        )
      );
    };

  /* =========================================
     LOSS TIME FUNCTIONS
  ========================================= */

  const addLossReason = () => {
    setLossReasons((prev) => [
      ...prev,
      {
        reason: "",
        minutes: "",
      },
    ]);
  };

  const removeLossReason = (index) => {
    setLossReasons((prev) =>
      prev.filter((_, i) => i !== index)
    );
  };

  const updateLossReason = (
    index,
    field,
    value
  ) => {
    setLossReasons((prev) => {
      const updated = [...prev];

      updated[index][field] = value;

      return updated;
    });
  };

  /* =========================================
     MACHINE SAVE
  ========================================= */

  const saveCurrentMachine = () => {
    if (!currentMachine) return;

    setMachineEntries((prev) => ({
      ...prev,

      [currentMachine.id]: {
        machineId: currentMachine.id,
        machineName:
          currentMachine.name,

        ...formData,

        rejectReasons,
        mouldRejectReasons,
        lossReasons,

        totalRejectQty,
        totalMouldRejectQty,
        totalLossMinutes,

        efficiency,

        showMouldSection,

        updatedAt:
          new Date().toISOString(),
      },
    }));
  };

  /* =========================================
     MACHINE LOAD
  ========================================= */

  const loadMachineData = (
    machineId
  ) => {
    const existing =
      machineEntries[machineId];

    // IMPORTANT FIX
    if (!existing) {
      resetMachineForm();
      return;
    }

    setFormData((prev) => ({
      ...prev,
      ...existing,
    }));

    setRejectReasons(
      existing.rejectReasons ||
        getDefaultRejectReasons()
    );

    setMouldRejectReasons(
      existing.mouldRejectReasons ||
        getDefaultMouldRejectReasons()
    );

    setLossReasons(
      existing.lossReasons ||
        getDefaultLossReasons()
    );

    setShowMouldSection(
      existing.showMouldSection ||
        false
    );
  };
    /* =========================================
     MACHINE NAVIGATION
  ========================================= */

  const nextMachine = () => {
    saveCurrentMachine();

    if (
      currentMachineIndex <
      filteredMachines.length - 1
    ) {
      const nextIndex =
        currentMachineIndex + 1;

      const nextMachineId =
        filteredMachines[nextIndex]?.id;

      setCurrentMachineIndex(
        nextIndex
      );

      setTimeout(() => {
        loadMachineData(
          nextMachineId
        );
      }, 0);
    }
  };

  const previousMachine = () => {
    saveCurrentMachine();

    if (currentMachineIndex > 0) {
      const prevIndex =
        currentMachineIndex - 1;

      const prevMachineId =
        filteredMachines[prevIndex]?.id;

      setCurrentMachineIndex(
        prevIndex
      );

      setTimeout(() => {
        loadMachineData(
          prevMachineId
        );
      }, 0);
    }
  };

  /* =========================================
     FINAL SUBMIT
  ========================================= */

  const finalSubmit = () => {
    saveCurrentMachine();

    const payload = {
      date: formData.date,

      hall: formData.hall,

      shift: formData.shift,

      timeSlot: formData.timeSlot,

      totalMachines:
        filteredMachines.length,

      completedMachines:
        Object.keys(
          machineEntries
        ).length,

      machines:
        Object.values(
          machineEntries
        ),

      createdAt:
        new Date().toISOString(),
    };

    console.log(
      "FINAL PRODUCTION DATA",
      payload
    );

    alert(
      "Production Entry Submitted Successfully"
    );

    console.log(
      JSON.stringify(
        payload,
        null,
        2
      )
    );
  };

  /* =========================================
     RETURN
  ========================================= */

  return {
    entries,
    setEntries,

    setupComplete,
    setSetupComplete,

    currentMachineIndex,
    setCurrentMachineIndex,

    machineEntries,
    setMachineEntries,

    showMouldSection,
    setShowMouldSection,

    formData,
    setFormData,

    rejectReasons,
    mouldRejectReasons,
    lossReasons,

    rejectReasonOptions,
    lossTimeReasonOptions,

    shiftATimes,
    shiftBTimes,

    filteredMachines,
    currentMachine,

    progress,
    efficiency,

    totalRejectQty,
    totalMouldRejectQty,
    totalLossMinutes,

    handleChange,
    handleHallChange,
    handleShiftChange,
    handleMouldToggle,

    updateRejectReason,
    addCustomRejectReason,
    removeCustomRejectReason,

    addMouldRejectReason,
    removeMouldRejectReason,
    updateMouldRejectReason,
    addCustomMouldRejectReason,
    removeCustomMouldRejectReason,

    addLossReason,
    removeLossReason,
    updateLossReason,

    saveCurrentMachine,
    loadMachineData,

    nextMachine,
    previousMachine,

    resetMachineForm,

    finalSubmit,
  };
};

export default useProductionEntry;