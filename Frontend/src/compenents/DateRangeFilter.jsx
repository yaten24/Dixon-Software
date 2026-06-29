import React, {
  useState,
  useEffect,
  useRef,
} from "react";
import { DateRange } from "react-date-range";
import { format } from "date-fns";
import { FaCalendarAlt } from "react-icons/fa";

const DateRangeFilter = ({
  fromDate,
  toDate,
  setFromDate,
  setToDate,
}) => {
  const [showCalendar, setShowCalendar] =
    useState(false);

  const calendarRef = useRef(null);

  const [range, setRange] = useState([
    {
      startDate: fromDate
        ? new Date(fromDate)
        : new Date(),
      endDate: toDate
        ? new Date(toDate)
        : new Date(),
      key: "selection",
    },
  ]);

  useEffect(() => {
    const handleClickOutside = (
      event
    ) => {
      if (
        calendarRef.current &&
        !calendarRef.current.contains(
          event.target
        )
      ) {
        setShowCalendar(false);
      }
    };

    document.addEventListener(
      "mousedown",
      handleClickOutside
    );

    return () =>
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
  }, []);

  const handleSelect = (ranges) => {
    const selection =
      ranges.selection;

    setRange([selection]);

    setFromDate(
      format(
        selection.startDate,
        "yyyy-MM-dd"
      )
    );

    setToDate(
      format(
        selection.endDate,
        "yyyy-MM-dd"
      )
    );
  };

  return (
    <div
      className="relative w-full"
      ref={calendarRef}
    >
      <label className="block text-sm font-medium text-slate-600 mb-2">
        Date Range
      </label>

      {/* Trigger */}

      <button
        type="button"
        onClick={() =>
          setShowCalendar(
            !showCalendar
          )
        }
        className="
          w-full
          h-12
          px-4
          bg-slate-50
          border
          border-slate-300
          flex
          items-center
          justify-between
          text-sm
          text-slate-700
          hover:border-blue-500
          transition-all
          duration-200
        "
      >
        <span className="truncate">
          {fromDate && toDate
            ? `${fromDate} → ${toDate}`
            : "Select Date Range"}
        </span>

        <FaCalendarAlt className="text-slate-500 flex-shrink-0" />
      </button>

      {/* Calendar */}

      {showCalendar && (
        <div
          className="
            absolute
            top-[56px]
            left-0
            z-50
            bg-white
            border
            border-slate-300
            shadow-xl
            overflow-hidden
          "
        >
          <DateRange
            editableDateInputs
            moveRangeOnFirstSelection={
              false
            }
            ranges={range}
            onChange={handleSelect}
            months={1}
            direction="vertical"
            rangeColors={[
              "#2563eb",
            ]}
          />

          <div className="border-t border-slate-200 p-3">
            <button
              onClick={() =>
                setShowCalendar(
                  false
                )
              }
              className="
                w-full
                h-10
                bg-blue-600
                hover:bg-blue-700
                text-white
                text-sm
                font-medium
                transition-all
              "
            >
              Apply Date Range
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default DateRangeFilter;