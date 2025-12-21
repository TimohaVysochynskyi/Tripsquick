const qs = (s) => document.querySelector(s);

export const initDateRangePicker = () => {
  const editBtn = qs("#date-picker-btn");
  const overlay = qs("#date-picker-overlay");
  const popup = qs("#date-picker-popup");
  const closeBtn = qs("#date-picker-close");
  const cancelBtn = qs("#date-picker-cancel");
  const applyBtn = qs("#date-picker-apply");
  const prevMonthBtn = qs("#prev-month");
  const nextMonthBtn = qs("#next-month");
  const monthYearDisplay = qs("#calendar-month-year");
  const calendarDays = qs("#calendar-days");
  const rangeDisplay = qs("#range-display");
  const selectedDatesDisplay = qs("#selected-dates");

  if (!editBtn || !overlay || !popup) return;

  const body = document.body;
  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  let currentDate = new Date(2025, 4, 1);
  let startDate = new Date(2025, 4, 15);
  let endDate = new Date(2025, 4, 22);
  let selectingStart = true;

  const formatDateRange = (start, end) => {
    const startMonth = monthNames[start.getMonth()].substring(0, 3);
    const endMonth = monthNames[end.getMonth()].substring(0, 3);
    const startDay = start.getDate();
    const endDay = end.getDate();
    const year = end.getFullYear();

    if (start.getMonth() === end.getMonth()) {
      return `${startMonth} ${startDay} - ${endDay}, ${year}`;
    } else {
      return `${startMonth} ${startDay} - ${endMonth} ${endDay}, ${year}`;
    }
  };

  const openPicker = () => {
    overlay.classList.remove("opacity-0", "invisible", "pointer-events-none");
    overlay.classList.add("opacity-100");
    popup.classList.remove("scale-95", "opacity-0");
    popup.classList.add("scale-100", "opacity-100");
    body.classList.add("overflow-hidden");
    renderCalendar();
  };

  const closePicker = () => {
    overlay.classList.remove("opacity-100");
    overlay.classList.add("opacity-0", "invisible", "pointer-events-none");
    popup.classList.remove("scale-100", "opacity-100");
    popup.classList.add("scale-95", "opacity-0");
    body.classList.remove("overflow-hidden");
  };

  const renderCalendar = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    monthYearDisplay.textContent = `${monthNames[month]} ${year}`;

    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    calendarDays.innerHTML = "";

    for (let i = 0; i < firstDay; i++) {
      const emptyCell = document.createElement("div");
      calendarDays.appendChild(emptyCell);
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const dayDate = new Date(year, month, day);
      const dayCell = document.createElement("button");
      dayCell.textContent = day;
      dayCell.className =
        "h-8 w-full cursor-pointer rounded-md text-xs font-medium text-gray-900 transition-colors hover:bg-gray-100 dark:text-gray-100 dark:hover:bg-white/10 sm:h-10 sm:rounded-lg sm:text-sm";

      const isStart = startDate && dayDate.toDateString() === startDate.toDateString();
      const isEnd = endDate && dayDate.toDateString() === endDate.toDateString();
      const isInRange = startDate && endDate && dayDate > startDate && dayDate < endDate;

      if (isStart || isEnd) {
        dayCell.className =
          "h-8 w-full cursor-pointer rounded-md bg-gray-900 text-xs font-medium text-white dark:bg-white dark:text-gray-900 sm:h-10 sm:rounded-lg sm:text-sm";
      } else if (isInRange) {
        dayCell.className =
          "h-8 w-full cursor-pointer rounded-md bg-gray-200 text-xs font-medium text-gray-900 dark:bg-white/10 dark:text-gray-100 sm:h-10 sm:rounded-lg sm:text-sm";
      }

      dayCell.addEventListener("click", () => {
        if (selectingStart) {
          startDate = dayDate;
          endDate = null;
          selectingStart = false;
        } else {
          if (dayDate < startDate) {
            endDate = startDate;
            startDate = dayDate;
          } else {
            endDate = dayDate;
          }
          selectingStart = true;
        }

        if (startDate && endDate) {
          rangeDisplay.textContent = formatDateRange(startDate, endDate);
        } else if (startDate) {
          rangeDisplay.textContent = "Select end date...";
        }

        renderCalendar();
      });

      calendarDays.appendChild(dayCell);
    }

    if (startDate && endDate) {
      rangeDisplay.textContent = formatDateRange(startDate, endDate);
    }
  };

  editBtn.addEventListener("click", openPicker);
  closeBtn.addEventListener("click", closePicker);
  cancelBtn.addEventListener("click", closePicker);

  applyBtn.addEventListener("click", () => {
    if (startDate && endDate) {
      selectedDatesDisplay.textContent = formatDateRange(startDate, endDate);
      closePicker();
    }
  });

  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) closePicker();
  });

  prevMonthBtn.addEventListener("click", () => {
    currentDate.setMonth(currentDate.getMonth() - 1);
    renderCalendar();
  });

  nextMonthBtn.addEventListener("click", () => {
    currentDate.setMonth(currentDate.getMonth() + 1);
    renderCalendar();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !overlay.classList.contains("invisible")) {
      closePicker();
    }
  });
};

export const initPeopleDropdown = () => {
  const wrap = qs("[data-people-dd]");
  if (!wrap) return;
  const trigger = wrap.querySelector("[data-trigger]");
  const menu = wrap.querySelector("[data-menu]");
  const chevron = wrap.querySelector("[data-chevron]");
  const input = wrap.querySelector('input[name="people"]');
  const label = wrap.querySelector(".select-label");
  const set = (open) => {
    menu.classList.toggle("hidden", !open);
    trigger.setAttribute("aria-expanded", open);
    chevron.classList.toggle("rotate-180", open);
  };
  trigger.addEventListener("click", () => set(trigger.getAttribute("aria-expanded") !== "true"));
  menu.addEventListener("click", (e) => {
    const b = e.target.closest('button[role="option"]');
    if (!b) return;
    menu.querySelectorAll('button[role="option"]').forEach((x) => {
      x.classList.remove("bg-black", "text-white");
      x.setAttribute("aria-selected", "false");
    });
    b.classList.add("bg-black", "text-white");
    b.setAttribute("aria-selected", "true");
    const v = b.dataset.value;
    label.textContent = v;
    input.value = v;
    set(false);
  });
  document.addEventListener("click", (e) => {
    if (!wrap.contains(e.target)) set(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") set(false);
  });
};
