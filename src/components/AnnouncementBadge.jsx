const GRADIENT = 'bg-gradient-to-r from-[#4F39F6] to-[#9514FA]';

const AnnouncementBadge = ({ children }) => {
  return (
    <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#E1E7FF] px-4 py-2">
      <span className="relative h-4 w-4 shrink-0" aria-hidden="true">
        <span className={`absolute inset-0 rounded-full ${GRADIENT} opacity-20`}></span>
        <span className={`absolute top-0.5 left-0.5 h-3 w-3 rounded-full ${GRADIENT} opacity-40`}></span>
        <span className={`absolute top-[5px] left-[5px] h-1.5 w-1.5 rounded-full ${GRADIENT}`}></span>
      </span>
      <span className={`${GRADIENT} bg-clip-text text-sm font-medium text-transparent sm:text-base`}>
        {children}
      </span>
    </div>
  );
};

export default AnnouncementBadge;
