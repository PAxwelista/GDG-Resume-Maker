"use client";

import React from "react";
import { type ResumeData, type Entry } from "@/lib/initialData";
import { FormSection } from "./FormSection";
import { Input } from "./Input";
import { MultipleInterSection } from "./MultipleInterSection";
import { ModifiableSection } from "@/types";

const newItemStructure = {
    experience: { title: "", company: "", duration: "", points: [""] },
    projects: { title: "", link: "", stack: "", points: [""] },
    education: { degree: "", university: "", details: "" },
};

// --- Main Form Component ---
export const ResumeForm = ({
    data,
    setData,
}: {
    data: ResumeData;
    setData: React.Dispatch<React.SetStateAction<ResumeData>>;
}) => {
    // --- HANDLER FUNCTIONS ---

    // Handles changes for simple, top-level text fields
    const handleTextChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        if (name.includes(".")) {
            const [outerKey, innerKey] = name.split(".") as [keyof ResumeData, string];
            setData(prevData => ({
                ...prevData,
                [outerKey]: {
                    // @ts-ignore
                    ...prevData[outerKey],
                    [innerKey]: value,
                },
            }));
        } else {
            setData(prevData => ({ ...prevData, [name]: value }));
        }
    };

    // Handles changes within an array of objects (like projects, experience)
    const handleArrayChange = (section: ModifiableSection, index: number, field: keyof Entry, value: string) => {
        setData(prevData => {
            const newArray = [...prevData[section]];
            newArray[index] = { ...newArray[index], [field]: value };
            return { ...prevData, [section]: newArray };
        });
    };

    const addArrayItem = (section: ModifiableSection) => {
        const newItem = newItemStructure[section];
        setData(prevData => ({ ...prevData, [section]: [...prevData[section], newItem] }));
    };

    const removeArrayItem = (section: ModifiableSection, index: number) => {
        setData(prevData => ({
            ...prevData,
            [section]: prevData[section].filter((_, i) => i !== index),
        }));
    };

    // --- NEW: Handlers for nested bullet points ---
    const handlePointChange = (section: ModifiableSection, entryIndex: number, pointIndex: number, value: string) => {
        setData(prevData => {
            const newArray = [...prevData[section]];
            const newPoints = [...newArray[entryIndex].points];
            newPoints[pointIndex] = value;
            newArray[entryIndex] = { ...newArray[entryIndex], points: newPoints };
            return { ...prevData, [section]: newArray };
        });
    };

    const addPoint = (section: ModifiableSection, entryIndex: number) => {
        setData(prevData => {
            const newArray = [...prevData[section]];
            const newPoints = [...newArray[entryIndex].points, ""]; // Add a new empty point
            newArray[entryIndex] = { ...newArray[entryIndex], points: newPoints };
            return { ...prevData, [section]: newArray };
        });
    };

    const removePoint = (section: ModifiableSection, entryIndex: number, pointIndex: number) => {
        setData(prevData => {
            const newArray = [...prevData[section]];
            const newPoints = newArray[entryIndex].points.filter((_, i) => i !== pointIndex);
            newArray[entryIndex] = { ...newArray[entryIndex], points: newPoints };
            return { ...prevData, [section]: newArray };
        });
    };

    // --- RENDER ---
    return (
        <div className="p-4 bg-gray-50 rounded-lg max-h-screen overflow-y-auto">
            <FormSection title="Personal Details">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <Input
                        label="Full Name"
                        name="name"
                        value={data.name}
                        onChange={handleTextChange}
                    />
                    <Input
                        label="Phone"
                        name="contact.phone"
                        value={data.contact.phone}
                        onChange={handleTextChange}
                    />
                    <Input
                        label="Email"
                        name="contact.email"
                        value={data.contact.email}
                        onChange={handleTextChange}
                    />
                    <Input
                        label="LinkedIn"
                        name="contact.linkedin"
                        value={data.contact.linkedin}
                        onChange={handleTextChange}
                    />
                    <Input
                        label="GitHub"
                        name="contact.github"
                        value={data.contact.github}
                        onChange={handleTextChange}
                    />
                    <Input
                        label="Website"
                        name="contact.website"
                        value={data.contact.website}
                        onChange={handleTextChange}
                    />
                </div>
            </FormSection>

            <MultipleInterSection
                handlePointChange={handlePointChange}
                removePoint={removePoint}
                addPoint={addPoint}
                addArrayItem={addArrayItem}
                removeArrayItem={removeArrayItem}
                handleArrayChange={handleArrayChange}
                data={data}
                entries={"education"}
            />

            <MultipleInterSection
                handlePointChange={handlePointChange}
                removePoint={removePoint}
                addPoint={addPoint}
                addArrayItem={addArrayItem}
                removeArrayItem={removeArrayItem}
                handleArrayChange={handleArrayChange}
                data={data}
                entries={"experience"}
            />

            <MultipleInterSection
                handlePointChange={handlePointChange}
                removePoint={removePoint}
                addPoint={addPoint}
                addArrayItem={addArrayItem}
                removeArrayItem={removeArrayItem}
                handleArrayChange={handleArrayChange}
                data={data}
                entries={"projects"}
            />
        </div>
    );
};
