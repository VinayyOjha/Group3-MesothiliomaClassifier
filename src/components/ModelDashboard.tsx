import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { motion } from "framer-motion"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts"
import { modelResults } from "../modelresults"

export default function ModelDashboard() {
  const maxConfusionValue = Math.max(
    ...modelResults.flatMap((m: any) => m.confusion?.flat() || [])
  )

  return (
    <div className="p-8 space-y-10">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">
          Mesothelioma Model Dashboard
        </h1>
      </div>

      {/* Summary Cards */}
      <div className="grid md:grid-cols-3 gap-6">
        {modelResults.map((model: any) => (
          <Card key={model.name} className="rounded-2xl shadow-md py-4">
            <CardHeader>
              <CardTitle className="text-lg">
                {model.name}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-1">
              <p>
                Accuracy:{" "}
                <span className="font-semibold">
                  {model.accuracy}%
                </span>
              </p>
              <p>
                ROC:{" "}
                <span className="font-semibold">
                  {model.roc}
                </span>
              </p>
              <p>
                Errors:{" "}
                <span className="font-semibold text-red-400">
                  {model.errors}
                </span>
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card className="rounded-2xl shadow-md">
          <CardHeader>
            <CardTitle>Accuracy Comparison</CardTitle>
          </CardHeader>
          <CardContent className="h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={modelResults}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis domain={[90, 100]} />
                <Tooltip />
                <Bar
                  dataKey="accuracy"
                  isAnimationActive
                  animationDuration={1000}
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="rounded-2xl shadow-md">
          <CardHeader>
            <CardTitle>ROC Comparison</CardTitle>
          </CardHeader>
          <CardContent className="h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={modelResults}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis domain={[0.9, 1]} />
                <Tooltip />
                <Bar
                  dataKey="roc"
                  isAnimationActive
                  animationDuration={1000}
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Tabs for Confusion Matrix */}
      <Tabs defaultValue={modelResults[0].name}>
        <TabsList className="grid grid-cols-3 w-full max-w-xl">
          {modelResults.map((model) => (
            <TabsTrigger key={model.name} value={model.name}>
              {model.name}
            </TabsTrigger>
          ))}
        </TabsList>

        {modelResults.map((model: any) => (
          <TabsContent key={model.name} value={model.name}>
            <Card className="rounded-2xl shadow-md mt-6">
              <CardHeader>
                <CardTitle>
                  Confusion Matrix (Heatmap)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  {model.confusion?.flat().map(
                    (value: number, idx: number) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.4 }}
                        className="rounded-2xl p-10 text-center text-xl font-semibold"
                        style={{
                          backgroundColor: `rgba(34,197,94, ${
                            value / maxConfusionValue
                          })`,
                        }}
                      >
                        {value}
                      </motion.div>
                    )
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  )
}
