interface DayIconProps {
  day: number;
  className?: string;
}

export function DayIcon({ day, className }: DayIconProps) {
  const renderPaths = () => {
    switch (day) {
      case 1:
        return (
          <>
            <path d="M20 12v8a2 2 0 01-2 2H6a2 2 0 01-2-2v-8" />
            <path d="M2 7h20v5H2z" />
            <path d="M12 22V7" />
            <path d="M12 7H7.5a2.5 2.5 0 110-5C11 2 12 7 12 7z" />
            <path d="M12 7h4.5a2.5 2.5 0 100-5C13 2 12 7 12 7z" />
          </>
        );
      case 2:
        return (
          <>
            <path d="M9 18V5l12-2v13" />
            <circle cx="6" cy="18" r="3" />
            <circle cx="18" cy="16" r="3" />
          </>
        );
      case 3:
        return (
          <>
            <path d="M17 8h1a4 4 0 110 8h-1" />
            <path d="M3 8h14v9a4 4 0 01-4 4H7a4 4 0 01-4-4V8z" />
            <path d="M6 2v3M10 2v3M14 2v3" />
          </>
        );
      case 4:
        return (
          <>
            <path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07" />
            <circle cx="12" cy="12" r="2.5" />
          </>
        );
      case 5:
        return (
          <>
            <path d="M20.24 12.24a6 6 0 00-8.49-8.49L5 10.5V19h8.5z" />
            <path d="M16 8L2 22" />
            <path d="M17.5 15H9" />
          </>
        );
      case 6:
        return (
          <>
            <circle cx="9" cy="7" r="3" />
            <path d="M3 20v-1a5 5 0 015-5h2a5 5 0 015 5v1" />
            <circle cx="17" cy="8" r="2.5" />
            <path d="M21 20v-1a4 4 0 00-3-3.87" />
          </>
        );
      case 7:
        return (
          <>
            <rect x="2" y="4" width="20" height="16" rx="2" />
            <path d="M7 4v16M17 4v16M2 12h20M2 8h5M2 16h5M17 8h5M17 16h5" />
          </>
        );
      case 8:
        return (
          <>
            <path d="M22 2L11 13" />
            <path d="M22 2l-7 20-4-9-9-4 20-7z" />
          </>
        );
      case 9:
        return (
          <>
            <path d="M12 22V6" />
            <path d="M12 6l6 3-6 3" />
            <path d="M12 10L6 13l6 3" />
          </>
        );
      case 10:
        return (
          <>
            <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
            <path d="M8 9h8M8 13h5" />
          </>
        );
      case 11:
        return (
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        );
      case 12:
        return (
          <>
            <path d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z" />
            <path d="M9 21V12h6v9" />
          </>
        );
      case 13:
        return (
          <>
            <circle cx="12" cy="8" r="5" />
            <path d="M8.5 12.5L7 22l5-3 5 3-1.5-9.5" />
          </>
        );
      case 14:
        return (
          <>
            <path d="M4 4h16a2 2 0 012 2v12a2 2 0 01-2 2H4a2 2 0 01-2-2V6a2 2 0 012-2z" />
            <path d="M22 6l-10 7L2 6" />
          </>
        );
      case 15:
        return (
          <>
            <circle cx="12" cy="5" r="2.5" />
            <path d="M12 7.5V21" />
            <path d="M5 13H2a10 10 0 0020 0h-3" />
          </>
        );
      case 16:
        return (
          <>
            <path d="M12 22v-9" />
            <path d="M12 13C12 8 16 5 20 5c0 4-3 8-8 8z" />
            <path d="M12 15C12 10 8 7 4 7c0 4 3 8 8 8z" />
          </>
        );
      case 17:
        return (
          <path d="M9.59 4.59A2 2 0 1111 8H2m10.59 11.41A2 2 0 1014 16H2m15.73-8.27A2.5 2.5 0 1119.5 12H2" />
        );
      case 18:
        return (
          <>
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            <path d="M9 12l2 2 4-4" />
          </>
        );
      case 19:
        return (
          <>
            <circle cx="9" cy="12" r="5" />
            <circle cx="15" cy="12" r="5" />
          </>
        );
      case 20:
        return (
          <>
            <path d="M11 20A7 7 0 019.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z" />
            <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
          </>
        );
      case 21:
        return (
          <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
        );
      case 22:
        return (
          <>
            <path d="M4 19.5A2.5 2.5 0 016.5 17H20" />
            <path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z" />
          </>
        );
      case 23:
        return (
          <>
            <circle cx="12" cy="12" r="9" />
            <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
          </>
        );
      case 24:
        return <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />;
      case 25:
        return (
          <>
            <path d="M6 2h12M6 22h12" />
            <path d="M7 2v5a5 5 0 0010 0V2" />
            <path d="M7 22v-5a5 5 0 0110 0v5" />
          </>
        );
      case 26:
        return (
          <path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 11-7.778 7.778 5.5 5.5 0 017.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4" />
        );
      case 27:
        return (
          <>
            <path d="M9 18h6M10 22h4" />
            <path d="M12 2a7 7 0 00-4 12.74V17h8v-2.26A7 7 0 0012 2z" />
          </>
        );
      case 28:
        return (
          <>
            <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z" />
            <path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16z" />
          </>
        );
      case 29:
        return (
          <>
            <path d="M2 3h6a4 4 0 014 4v14a3 3 0 00-3-3H2z" />
            <path d="M22 3h-6a4 4 0 00-4 4v14a3 3 0 013-3h7z" />
          </>
        );
      case 30:
      default:
        return (
          <>
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="M3 7l9 6 9-6" />
            <circle cx="12" cy="13" r="2.2" fill="currentColor" />
          </>
        );
    }
  };

  return (
    <svg
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      {renderPaths()}
    </svg>
  );
}
