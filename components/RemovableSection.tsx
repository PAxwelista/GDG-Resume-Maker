import { ModifiableSection } from "@/types";

type Props = {
    children: React.ReactNode;
    removeArrayItem: (type: ModifiableSection, index: number) => void;
    index: number;
    section: ModifiableSection;
};

export const RemovableSection = ({ children, removeArrayItem, index, section }: Props) => {
    return (
        <div className="bg-gray-50 border rounded-md p-3 relative">
            <button
                onClick={() => removeArrayItem(section, index)}
                aria-label="Remove experience"
                className="absolute -top-3 -right-3 text-white bg-red-500 rounded-full h-7 w-7 flex items-center justify-center shadow"
            >
                x
            </button>
            {children}
        </div>
    );
};
