"use client"
interface Props {
  checked: boolean;
  onChange: () => void;
}

export default function Checkbox({ checked, onChange }: Props) {
  return (
     <label className="inline-flex cursor-pointer items-center">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="sr-only"
      />

      <span className="flex h-[22px] w-[22px] items-center justify-center border border-black bg-white text-black">
        {checked ? (
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
          >
            <path
              d="M5 13L9 17L19 7"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        ) : null}
      </span>
    </label>
  );
}