"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Plus,
  Search,
  Edit,
  Copy,
  Trash2,
  Eye,
  FileText,
  ToggleLeft,
  ToggleRight,
  Clock,
  ChevronRight,
  X,
  GripVertical,
  Type,
  AlignLeft,
  Mail,
  Phone,
  Hash,
  Calendar,
  ChevronDown as ChevronDownIcon,
  CheckSquare,
  Circle,
  Check,
  Paperclip,
  Minus,
  Info,
  Settings,
  Save,
  Undo2,
} from "lucide-react";

// ─── Form Builder Types ───
interface FormField {
  id: string;
  type: string;
  label: string;
  placeholder: string;
  helpText: string;
  required: boolean;
  width: "full" | "half";
  options: string[];
}

const fieldTypeIcons: Record<string, React.ElementType> = {
  text: Type,
  textarea: AlignLeft,
  email: Mail,
  phone: Phone,
  number: Hash,
  date: Calendar,
  select: ChevronDownIcon,
  multi_select: CheckSquare,
  radio: Circle,
  checkbox: Check,
  file_upload: Paperclip,
  section_heading: Minus,
  info_block: Info,
};

const fieldTypeLabels: Record<string, string> = {
  text: "Short Text",
  textarea: "Long Text",
  email: "Email",
  phone: "Phone",
  number: "Number",
  date: "Date",
  select: "Dropdown",
  multi_select: "Multi-Select",
  radio: "Radio Buttons",
  checkbox: "Checkbox",
  file_upload: "File Upload",
  section_heading: "Section Divider",
  info_block: "Info Block",
};

// ─── Sample Forms ───
const sampleForms = [
  { id: "1", name: "US Tourist Visa Application", service: "UK → USA · Tourist Visa", version: 3, isActive: true, fields: 18, lastUpdated: "29 May 2025" },
  { id: "2", name: "Canada Student Visa Application", service: "UK → Canada · Student Visa", version: 2, isActive: true, fields: 24, lastUpdated: "28 May 2025" },
  { id: "3", name: "UAE Tourist Visa Application", service: "UK → UAE · Tourist Visa", version: 1, isActive: true, fields: 12, lastUpdated: "25 May 2025" },
  { id: "4", name: "Australia Business Visa", service: "UK → Australia · Business Visa", version: 1, isActive: false, fields: 20, lastUpdated: "20 May 2025" },
];

// ─── Default fields for the builder demo ───
const defaultFields: FormField[] = [
  { id: "1", type: "section_heading", label: "Personal Information", placeholder: "", helpText: "", required: false, width: "full", options: [] },
  { id: "2", type: "text", label: "Full Name", placeholder: "Enter your full name", helpText: "As shown on your passport", required: true, width: "full", options: [] },
  { id: "3", type: "email", label: "Email Address", placeholder: "your@email.com", helpText: "", required: true, width: "half", options: [] },
  { id: "4", type: "phone", label: "Phone Number", placeholder: "+44 ...", helpText: "Include country code", required: true, width: "half", options: [] },
  { id: "5", type: "date", label: "Date of Birth", placeholder: "", helpText: "", required: true, width: "half", options: [] },
  { id: "6", type: "select", label: "Nationality", placeholder: "Select your nationality", helpText: "", required: true, width: "half", options: ["British", "Indian", "Pakistani", "Nigerian", "Bangladeshi", "Other"] },
  { id: "7", type: "section_heading", label: "Travel Details", placeholder: "", helpText: "", required: false, width: "full", options: [] },
  { id: "8", type: "date", label: "Travel Date (From)", placeholder: "", helpText: "", required: true, width: "half", options: [] },
  { id: "9", type: "date", label: "Travel Date (To)", placeholder: "", helpText: "", required: true, width: "half", options: [] },
  { id: "10", type: "textarea", label: "Purpose of Visit", placeholder: "Describe the purpose of your trip...", helpText: "", required: true, width: "full", options: [] },
  { id: "11", type: "radio", label: "Have you visited this country before?", placeholder: "", helpText: "", required: true, width: "full", options: ["Yes", "No"] },
];

export default function FormsPage() {
  const [view, setView] = useState<"list" | "builder">("list");
  const [fields, setFields] = useState<FormField[]>(defaultFields);
  const [selectedField, setSelectedField] = useState<FormField | null>(null);
  const [showFieldPicker, setShowFieldPicker] = useState(false);

  const addField = (type: string) => {
    const newField: FormField = {
      id: String(Date.now()),
      type,
      label: fieldTypeLabels[type] || "New Field",
      placeholder: "",
      helpText: "",
      required: false,
      width: "full",
      options: type === "select" || type === "radio" || type === "multi_select" ? ["Option 1", "Option 2"] : [],
    };
    setFields([...fields, newField]);
    setSelectedField(newField);
    setShowFieldPicker(false);
  };

  const removeField = (id: string) => {
    setFields(fields.filter((f) => f.id !== id));
    if (selectedField?.id === id) setSelectedField(null);
  };

  const updateField = (id: string, updates: Partial<FormField>) => {
    setFields(fields.map((f) => (f.id === id ? { ...f, ...updates } : f)));
    if (selectedField?.id === id) setSelectedField({ ...selectedField, ...updates });
  };

  // ─── LIST VIEW ───
  if (view === "list") {
    return (
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-brand-navy">Form Builder</h1>
            <p className="text-sm text-muted mt-1">Create and manage application forms for your visa services.</p>
          </div>
          <Button onClick={() => setView("builder")} className="gap-2">
            <Plus className="w-4 h-4" />
            Create New Form
          </Button>
        </div>

        <div className="space-y-4">
          {sampleForms.map((form) => (
            <Card key={form.id} className="border-0 shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-brand-navy/5 flex items-center justify-center flex-shrink-0">
                      <FileText className="w-6 h-6 text-brand-navy" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold text-brand-navy">{form.name}</h3>
                        {form.isActive ? (
                          <Badge variant="success" className="text-xs">Active</Badge>
                        ) : (
                          <Badge variant="outline" className="text-xs">Draft</Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted">{form.service}</p>
                      <div className="flex items-center gap-4 mt-2 text-xs text-muted">
                        <span className="flex items-center gap-1"><FileText className="w-3 h-3" /> {form.fields} fields</span>
                        <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> v{form.version}</span>
                        <span>Updated {form.lastUpdated}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <Button onClick={() => toast.info(`Previewing form: "${form.name}"`)} variant="ghost" size="sm" className="gap-1 text-xs"><Eye className="w-3.5 h-3.5" /> Preview</Button>
                    <Button variant="ghost" size="sm" className="gap-1 text-xs" onClick={() => setView("builder")}><Edit className="w-3.5 h-3.5" /> Edit</Button>
                    <Button onClick={() => toast.success(`Form "${form.name}" cloned successfully!`)} variant="ghost" size="sm" className="gap-1 text-xs"><Copy className="w-3.5 h-3.5" /> Clone</Button>
                    <Button onClick={() => toast.success(`Form "${form.name}" deleted successfully!`)} variant="ghost" size="sm" className="gap-1 text-xs text-red-500 hover:text-red-600 hover:bg-red-50"><Trash2 className="w-3.5 h-3.5" /> Delete</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  // ─── BUILDER VIEW ───
  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col">
      {/* Toolbar */}
      <div className="flex items-center justify-between bg-white border-b border-gray-200 px-4 py-3 rounded-t-xl">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" onClick={() => setView("list")} className="gap-1">
            <ChevronRight className="w-4 h-4 rotate-180" /> Back
          </Button>
          <div className="border-l border-gray-200 h-6 mx-2" />
          <input
            type="text"
            defaultValue="US Tourist Visa Application"
            className="text-lg font-semibold text-brand-navy bg-transparent border-none outline-none focus:ring-0 w-auto"
          />
          <Badge variant="outline" className="text-xs">v3</Badge>
        </div>
        <div className="flex items-center gap-2">
          <Button onClick={() => toast.info("Opening form preview...")} variant="ghost" size="sm" className="gap-1"><Eye className="w-4 h-4" /> Preview</Button>
          <Button onClick={() => toast.success("Form draft saved successfully!")} variant="outline" size="sm" className="gap-1"><Save className="w-4 h-4" /> Save Draft</Button>
          <Button onClick={() => { toast.success("Form published successfully!"); setView("list"); }} size="sm" className="gap-1"><Check className="w-4 h-4" /> Publish</Button>
        </div>
      </div>

      {/* Builder Layout */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left — Field List */}
        <div className="w-64 bg-white border-r border-gray-200 overflow-y-auto hidden lg:block">
          <div className="p-3">
            <p className="text-xs font-semibold text-muted uppercase tracking-wider mb-3">Fields ({fields.length})</p>
            <div className="space-y-1">
              {fields.map((field) => {
                const Icon = fieldTypeIcons[field.type] || Type;
                return (
                  <button
                    key={field.id}
                    onClick={() => setSelectedField(field)}
                    className={`w-full flex items-center gap-2 px-3 py-2 rounded-[var(--radius-md)] text-sm transition-all text-left ${
                      selectedField?.id === field.id
                        ? "bg-brand-red/10 text-brand-red"
                        : "hover:bg-gray-50 text-gray-700"
                    }`}
                  >
                    <GripVertical className="w-3 h-3 text-gray-300 cursor-grab" />
                    <Icon className="w-4 h-4 flex-shrink-0" />
                    <span className="truncate text-xs">{field.label}</span>
                    {field.required && <span className="text-brand-red text-xs ml-auto">*</span>}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Center — Form Preview */}
        <div className="flex-1 overflow-y-auto bg-canvas p-6">
          <div className="max-w-2xl mx-auto">
            <Card className="border-0 shadow-lg">
              <CardContent className="p-8">
                <div className="space-y-5">
                  {fields.map((field) => {
                    const isSelected = selectedField?.id === field.id;

                    if (field.type === "section_heading") {
                      return (
                        <div
                          key={field.id}
                          onClick={() => setSelectedField(field)}
                          className={`border-b border-gray-200 pb-2 pt-4 cursor-pointer transition-all rounded ${
                            isSelected ? "ring-2 ring-brand-red p-3 -m-3 bg-red-50/50" : "hover:bg-gray-50 p-3 -m-3"
                          }`}
                        >
                          <h3 className="text-lg font-semibold text-brand-navy">{field.label}</h3>
                        </div>
                      );
                    }

                    if (field.type === "info_block") {
                      return (
                        <div
                          key={field.id}
                          onClick={() => setSelectedField(field)}
                          className={`bg-blue-50 border border-blue-200 rounded-[var(--radius-lg)] p-4 text-sm text-blue-700 cursor-pointer ${
                            isSelected ? "ring-2 ring-brand-red" : ""
                          }`}
                        >
                          <Info className="w-4 h-4 inline mr-2" />
                          {field.label}
                        </div>
                      );
                    }

                    return (
                      <div
                        key={field.id}
                        onClick={() => setSelectedField(field)}
                        className={`cursor-pointer transition-all rounded-[var(--radius-lg)] p-3 -m-3 ${
                          field.width === "half" ? "inline-block w-[calc(50%-8px)] align-top first:mr-4" : ""
                        } ${isSelected ? "ring-2 ring-brand-red bg-red-50/30" : "hover:bg-gray-50/50"}`}
                      >
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">
                          {field.label}
                          {field.required && <span className="text-brand-red ml-1">*</span>}
                        </label>
                        {field.type === "textarea" ? (
                          <textarea className="w-full h-20 px-3 py-2 border border-gray-200 rounded-[var(--radius-md)] text-sm bg-white resize-none" placeholder={field.placeholder} disabled />
                        ) : field.type === "select" ? (
                          <select className="w-full h-10 px-3 border border-gray-200 rounded-[var(--radius-md)] text-sm bg-white" disabled>
                            <option>{field.placeholder || "Select..."}</option>
                            {field.options.map((o) => <option key={o}>{o}</option>)}
                          </select>
                        ) : field.type === "radio" ? (
                          <div className="flex gap-4">
                            {field.options.map((o) => (
                              <label key={o} className="flex items-center gap-2 text-sm text-gray-600">
                                <input type="radio" disabled className="w-4 h-4" />
                                {o}
                              </label>
                            ))}
                          </div>
                        ) : field.type === "checkbox" ? (
                          <label className="flex items-center gap-2 text-sm text-gray-600">
                            <input type="checkbox" disabled className="w-4 h-4" />
                            {field.label}
                          </label>
                        ) : field.type === "file_upload" ? (
                          <div className="border-2 border-dashed border-gray-200 rounded-[var(--radius-lg)] p-6 text-center">
                            <Paperclip className="w-6 h-6 text-gray-300 mx-auto mb-2" />
                            <p className="text-xs text-muted">Click or drag file to upload</p>
                          </div>
                        ) : (
                          <input
                            type={field.type}
                            className="w-full h-10 px-3 border border-gray-200 rounded-[var(--radius-md)] text-sm bg-white"
                            placeholder={field.placeholder}
                            disabled
                          />
                        )}
                        {field.helpText && <p className="text-xs text-muted mt-1">{field.helpText}</p>}
                      </div>
                    );
                  })}
                </div>

                {/* Add Field Button */}
                <div className="mt-8 relative">
                  <Button variant="outline" className="w-full gap-2 border-dashed" onClick={() => setShowFieldPicker(!showFieldPicker)}>
                    <Plus className="w-4 h-4" />
                    Add Field
                  </Button>

                  {showFieldPicker && (
                    <div className="absolute bottom-full mb-2 left-0 right-0 bg-white border border-gray-200 rounded-[var(--radius-lg)] shadow-xl p-4 z-10 animate-scale-in">
                      <p className="text-xs font-semibold text-muted mb-3">Choose Field Type</p>
                      <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                        {Object.entries(fieldTypeLabels).map(([type, label]) => {
                          const Icon = fieldTypeIcons[type] || Type;
                          return (
                            <button
                              key={type}
                              onClick={() => addField(type)}
                              className="flex flex-col items-center gap-1.5 p-3 rounded-[var(--radius-md)] hover:bg-red-50 hover:text-brand-red text-gray-600 transition-colors text-xs"
                            >
                              <Icon className="w-5 h-5" />
                              {label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Right — Config Panel */}
        {selectedField && (
          <div className="w-80 bg-white border-l border-gray-200 overflow-y-auto hidden md:block">
            <div className="p-4 border-b border-gray-100 flex items-center justify-between">
              <h3 className="font-semibold text-sm text-brand-navy flex items-center gap-2">
                <Settings className="w-4 h-4" />
                Field Settings
              </h3>
              <button onClick={() => setSelectedField(null)} className="text-gray-400 hover:text-gray-600">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 space-y-4">
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Label</label>
                <Input
                  value={selectedField.label}
                  onChange={(e) => updateField(selectedField.id, { label: e.target.value })}
                  className="text-sm"
                />
              </div>
              {selectedField.type !== "section_heading" && selectedField.type !== "info_block" && (
                <>
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">Placeholder</label>
                    <Input
                      value={selectedField.placeholder}
                      onChange={(e) => updateField(selectedField.id, { placeholder: e.target.value })}
                      className="text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">Help Text</label>
                    <Input
                      value={selectedField.helpText}
                      onChange={(e) => updateField(selectedField.id, { helpText: e.target.value })}
                      className="text-sm"
                      placeholder="Shown below the field"
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-gray-600">Required</span>
                    <button onClick={() => updateField(selectedField.id, { required: !selectedField.required })}>
                      {selectedField.required ? <ToggleRight className="w-8 h-8 text-green-500" /> : <ToggleLeft className="w-8 h-8 text-gray-300" />}
                    </button>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">Width</label>
                    <div className="flex gap-2">
                      {(["full", "half"] as const).map((w) => (
                        <button
                          key={w}
                          onClick={() => updateField(selectedField.id, { width: w })}
                          className={`flex-1 py-1.5 text-xs font-medium rounded-[var(--radius-sm)] capitalize transition-colors ${
                            selectedField.width === w
                              ? "bg-brand-navy text-white"
                              : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                          }`}
                        >
                          {w}
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {(selectedField.type === "select" || selectedField.type === "radio" || selectedField.type === "multi_select") && (
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Options</label>
                  <div className="space-y-2">
                    {selectedField.options.map((opt, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <Input
                          value={opt}
                          onChange={(e) => {
                            const newOptions = [...selectedField.options];
                            newOptions[i] = e.target.value;
                            updateField(selectedField.id, { options: newOptions });
                          }}
                          className="text-xs h-8"
                        />
                        <button
                          onClick={() => {
                            const newOptions = selectedField.options.filter((_, j) => j !== i);
                            updateField(selectedField.id, { options: newOptions });
                          }}
                          className="text-gray-400 hover:text-red-500"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full text-xs"
                      onClick={() => updateField(selectedField.id, { options: [...selectedField.options, `Option ${selectedField.options.length + 1}`] })}
                    >
                      <Plus className="w-3 h-3 mr-1" /> Add Option
                    </Button>
                  </div>
                </div>
              )}

              <div className="border-t border-gray-100 pt-4 space-y-2">
                <Button onClick={() => toast.success("Field duplicated!")} variant="outline" size="sm" className="w-full text-xs gap-1">
                  <Copy className="w-3 h-3" /> Duplicate Field
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full text-xs gap-1 text-red-500 border-red-200 hover:bg-red-50"
                  onClick={() => removeField(selectedField.id)}
                >
                  <Trash2 className="w-3 h-3" /> Delete Field
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
