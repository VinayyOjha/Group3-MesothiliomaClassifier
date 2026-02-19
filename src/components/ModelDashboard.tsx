"use client"

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts"

import { modelResults } from "../modelresults"

export default function ModelDashboard() {
  return (
    <div className="grid gap-6 p-6 md:grid-cols-2">

      {/* Accuracy Chart */}
      <Card className="rounded-2xl shadow-md">
        <CardHeader>
          <CardTitle>Model Accuracy Comparison</CardTitle>
        </CardHeader>
        <CardContent className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={modelResults}>
              <XAxis dataKey="name" />
              <YAxis domain={[90, 100]} />
              <Tooltip />
              <Bar dataKey="accuracy" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* ROC Comparison */}
      <Card className="rounded-2xl shadow-md">
        <CardHeader>
          <CardTitle>ROC Area Comparison</CardTitle>
        </CardHeader>
        <CardContent className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={modelResults}>
              <XAxis dataKey="name" />
              <YAxis domain={[0.9, 1]} />
              <Tooltip />
              <Bar dataKey="roc" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

    </div>
  )
}
