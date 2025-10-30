"use client"

import { Sidebar } from "@/components/sidebar"
import { TopNav } from "@/components/top-nav"
import { useState } from "react"

export default function LabsPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const labResults = [
    {
      id: 1,
      test: "Complete Blood Count",
      date: "2025-10-28",
      status: "normal",
      results: [
        { name: "WBC", value: "7.2", unit: "K/uL", normal: "4.5-11.0" },
        { name: "RBC", value: "4.8", unit: "M/uL", normal: "4.5-5.9" },
        { name: "Hemoglobin", value: "14.2", unit: "g/dL", normal: "13.5-17.5" },
      ],
    },
    {
      id: 2,
      test: "Metabolic Panel",
      date: "2025-10-25",
      status: "warning",
      results: [
        { name: "Glucose", value: "115", unit: "mg/dL", normal: "70-100" },
        { name: "Creatinine", value: "0.9", unit: "mg/dL", normal: "0.7-1.3" },
        { name: "Sodium", value: "138", unit: "mEq/L", normal: "136-145" },
      ],
    },
  ]

  const getStatusColor = (status: string) => {
    return status === "normal" ? "text-green-600" : "text-yellow-600"
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar isOpen={sidebarOpen} onToggle={() => setSidebarOpen(!sidebarOpen)} />

      <div className="flex-1 flex flex-col overflow-hidden">
        <TopNav onMenuClick={() => setSidebarOpen(!sidebarOpen)} />

        <div className="flex-1 overflow-auto bg-gray-50 p-6">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold text-foreground mb-6">Laboratory Results</h1>

            <div className="space-y-6">
              {labResults.map((lab) => (
                <div key={lab.id} className="bg-white rounded-lg p-6 border border-gray-200">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-semibold text-foreground">{lab.test}</h2>
                    <span
                      className={`text-sm font-semibold px-3 py-1 rounded-full ${
                        lab.status === "normal" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {lab.status === "normal" ? "Normal" : "Review"}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-4">{lab.date}</p>

                  <div className="space-y-3">
                    {lab.results.map((result, idx) => (
                      <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div>
                          <p className="font-medium text-sm text-foreground">{result.name}</p>
                          <p className="text-xs text-gray-600">Normal: {result.normal}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-sm text-foreground">
                            {result.value} {result.unit}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
