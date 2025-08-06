"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Progress } from "@/components/ui/progress"
import { Slider } from "@/components/ui/slider"
import { 
  Code, 
  Palette, 
  Settings, 
  Eye,
  Copy,
  Check
} from "lucide-react"

export default function ComponentesPage() {
  const [copied, setCopied] = useState(false)
  const [progress, setProgress] = useState(33)
  const [sliderValue, setSliderValue] = useState([50])

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="min-h-screen bg-[#000000] p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white flex items-center gap-3">
              <Code className="h-8 w-8 text-[#5E17EB]" />
              Componentes de Prueba
            </h1>
            <p className="text-gray-400 mt-2">
              Biblioteca completa de componentes UI para testing y desarrollo
            </p>
          </div>
          
          <div className="flex items-center gap-4">
            <Badge variant="outline" className="border-[#5E17EB] text-[#5E17EB]">
              <Eye className="h-3 w-3 mr-1" />
              Vista Previa
            </Badge>
          </div>
        </div>

        {/* Grid de Componentes */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* Botones */}
          <Card className="bg-[#1C1C1C] border-[#374151]">
            <CardHeader>
              <CardTitle className="text-white flex items-center justify-between">
                <span>Botones</span>
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => copyToClipboard('Button')}
                  className="h-8 w-8 p-0"
                >
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-wrap gap-3">
                <Button className="bg-[#5E17EB] hover:bg-[#5E17EB]/90">Primario</Button>
                <Button variant="outline" className="border-[#374151] text-white hover:bg-[#2a2a2c]">Secundario</Button>
                <Button variant="ghost" className="text-white hover:bg-[#2a2a2c]">Ghost</Button>
                <Button variant="destructive" className="bg-red-500 hover:bg-red-600">Destructive</Button>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button size="sm" className="bg-[#5E17EB] hover:bg-[#5E17EB]/90">Small</Button>
                <Button size="lg" className="bg-[#5E17EB] hover:bg-[#5E17EB]/90">Large</Button>
              </div>
            </CardContent>
          </Card>

          {/* Inputs */}
          <Card className="bg-[#1C1C1C] border-[#374151]">
            <CardHeader>
              <CardTitle className="text-white flex items-center justify-between">
                <span>Inputs</span>
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => copyToClipboard('Input')}
                  className="h-8 w-8 p-0"
                >
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div>
                  <Label htmlFor="normal-input" className="text-gray-300">Input Normal</Label>
                  <Input 
                    id="normal-input"
                    placeholder="Escribe algo..." 
                    className="bg-[#2a2a2c] border-[#4B5563] text-white focus:border-[#5E17EB]"
                  />
                </div>
                <div>
                  <Label htmlFor="error-input" className="text-gray-300">Input con Error</Label>
                  <Input 
                    id="error-input"
                    placeholder="Error..." 
                    className="bg-[#2a2a2c] border-red-500 text-white focus:border-red-400"
                  />
                </div>
                <div>
                  <Label htmlFor="disabled-input" className="text-gray-300">Input Deshabilitado</Label>
                  <Input 
                    id="disabled-input"
                    placeholder="Deshabilitado" 
                    disabled
                    className="bg-[#2a2a2c] border-[#4B5563] text-gray-500"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Switches y Checkboxes */}
          <Card className="bg-[#1C1C1C] border-[#374151]">
            <CardHeader>
              <CardTitle className="text-white flex items-center justify-between">
                <span>Switches & Checkboxes</span>
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => copyToClipboard('Switch')}
                  className="h-8 w-8 p-0"
                >
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-gray-300">Switch Normal</span>
                  <Switch className="data-[state=checked]:bg-[#5E17EB]" />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-300">Switch Activo</span>
                  <Switch defaultChecked className="data-[state=checked]:bg-[#5E17EB]" />
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="checkbox1" />
                  <Label htmlFor="checkbox1" className="text-gray-300">Checkbox Normal</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="checkbox2" defaultChecked />
                  <Label htmlFor="checkbox2" className="text-gray-300">Checkbox Activo</Label>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Select y Radio */}
          <Card className="bg-[#1C1C1C] border-[#374151]">
            <CardHeader>
              <CardTitle className="text-white flex items-center justify-between">
                <span>Select & Radio</span>
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => copyToClipboard('Select')}
                  className="h-8 w-8 p-0"
                >
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div>
                  <Label htmlFor="select-demo" className="text-gray-300">Select</Label>
                  <Select>
                    <SelectTrigger className="bg-[#2a2a2c] border-[#4B5563] text-white focus:border-[#5E17EB]">
                      <SelectValue placeholder="Selecciona una opción" />
                    </SelectTrigger>
                    <SelectContent className="bg-[#2a2a2c] border-[#4B5563]">
                      <SelectItem value="option1" className="text-white hover:bg-[#374151]">Opción 1</SelectItem>
                      <SelectItem value="option2" className="text-white hover:bg-[#374151]">Opción 2</SelectItem>
                      <SelectItem value="option3" className="text-white hover:bg-[#374151]">Opción 3</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-gray-300">Radio Group</Label>
                  <RadioGroup defaultValue="option1" className="mt-2">
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="option1" id="r1" />
                      <Label htmlFor="r1" className="text-gray-300">Opción 1</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="option2" id="r2" />
                      <Label htmlFor="r2" className="text-gray-300">Opción 2</Label>
                    </div>
                  </RadioGroup>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Progress y Slider */}
          <Card className="bg-[#1C1C1C] border-[#374151]">
            <CardHeader>
              <CardTitle className="text-white flex items-center justify-between">
                <span>Progress & Slider</span>
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => copyToClipboard('Progress')}
                  className="h-8 w-8 p-0"
                >
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div>
                  <Label className="text-gray-300">Progress Bar</Label>
                  <Progress value={progress} className="mt-2" />
                  <div className="flex gap-2 mt-2">
                    <Button size="sm" onClick={() => setProgress(Math.max(0, progress - 10))}>-10%</Button>
                    <Button size="sm" onClick={() => setProgress(Math.min(100, progress + 10))}>+10%</Button>
                  </div>
                </div>
                <div>
                  <Label className="text-gray-300">Slider</Label>
                  <Slider
                    value={sliderValue}
                    onValueChange={setSliderValue}
                    max={100}
                    step={1}
                    className="mt-2"
                  />
                  <p className="text-sm text-gray-400 mt-1">Valor: {sliderValue[0]}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Badges */}
          <Card className="bg-[#1C1C1C] border-[#374151]">
            <CardHeader>
              <CardTitle className="text-white flex items-center justify-between">
                <span>Badges</span>
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => copyToClipboard('Badge')}
                  className="h-8 w-8 p-0"
                >
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-wrap gap-3">
                <Badge className="bg-[#5E17EB]">Default</Badge>
                <Badge variant="outline" className="border-[#5E17EB] text-[#5E17EB]">Outline</Badge>
                <Badge className="bg-green-500">Success</Badge>
                <Badge className="bg-red-500">Error</Badge>
                <Badge className="bg-yellow-500">Warning</Badge>
                <Badge className="bg-blue-500">Info</Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
} 