"use client";

import { Entry, ResumeData } from "@/lib/initialData";
import { FormSection } from "./FormSection";
import { Input } from "./Input";
import { RemovableSection } from "./RemovableSection";
import { ModifiableSection } from "@/types";

type Props = {
    handlePointChange: (elmt: ModifiableSection, index: number, secondIndex: number, value: string) => void;
    removePoint: (elmt: ModifiableSection, index: number, secondIndex: number) => void;
    addPoint: (elmt: ModifiableSection, index: number) => void;
    addArrayItem: (elmt: ModifiableSection) => void;
    removeArrayItem: (elmt: ModifiableSection, index: number) => void;
    handleArrayChange: (elmt: ModifiableSection, index: number, e: keyof Entry, value: string) => void;
    data: ResumeData;
    entries: ModifiableSection;
};

export const MultipleInterSection = ({
    handlePointChange,
    removePoint,
    addPoint,
    addArrayItem,
    removeArrayItem,
    handleArrayChange,
    data,
    entries,
}: Props) => {
    return (
        <FormSection title={entries}>
            <div className="space-y-4">
                {data[entries].map((value, index) => {
                    return (
                        <RemovableSection
                            removeArrayItem={removeArrayItem}
                            index={index}
                            key={index}
                            section={entries}
                        >
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                {Object.entries(value).map(
                                    ([key, val], i) =>
                                        !Array.isArray(val) && (
                                            <Input
                                                key={i}
                                                label={`Job ${key}`}
                                                name={`${value}[${index}].${key}`}
                                                value={val}
                                                onChange={e => handleArrayChange(entries, index, key as keyof Entry, e.target.value)}
                                            />
                                        )
                                )}
                            </div>

                            {value?.points&&
                            <div className="mt-3">
                                <label className="text-sm font-medium text-gray-700">Accomplishments</label>
                                <div className="space-y-2 mt-2">
                                    {value.points.map((point, pIndex) => (
                                        <div
                                            key={pIndex}
                                            className="flex items-start gap-2"
                                        >
                                            <span className="mt-2 text-gray-500">•</span>
                                            <textarea
                                                value={point}
                                                onChange={e =>
                                                    handlePointChange(entries, index, pIndex, e.target.value)
                                                }
                                                rows={2}
                                                className="flex-grow block w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-gray-400"
                                            />
                                            <button
                                                onClick={() => removePoint(entries, index, pIndex)}
                                                className="text-red-500 font-bold text-xl leading-none"
                                            >
                                                －
                                            </button>
                                        </div>
                                    ))}
                                    <button
                                        onClick={() => addPoint(entries, index)}
                                        className="text-sm text-gray-700 hover:text-black"
                                    >
                                        + Add point
                                    </button>
                                </div>
                            </div>}
                        </RemovableSection>
                    );
                })}
                <button
                    onClick={() => addArrayItem(entries)}
                    className="w-full mt-1 p-2 bg-black text-white rounded hover:bg-gray-800"
                >
                    + Add {entries}
                </button>
            </div>
        </FormSection>
    );
};
