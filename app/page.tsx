"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"
import {
  Thermometer,
  Users,
  TruckIcon,
  DollarSign,
  AlertTriangle,
  CheckCircle,
  Bell,
  Search,
  Menu,
  Home,
  BookOpen,
  Warehouse,
  Timer,
  CreditCard,
  BarChart3,
  Plus,
  Edit,
  Trash2,
  Eye,
  MapPin,
  FileText,
} from "lucide-react"

// Sample data for charts
const bookingTrendData = [
  { month: "Jan", preBookings: 45, confirmed: 38 },
  { month: "Feb", preBookings: 52, confirmed: 41 },
  { month: "Mar", preBookings: 48, confirmed: 44 },
  { month: "Apr", preBookings: 61, confirmed: 52 },
  { month: "May", preBookings: 55, confirmed: 48 },
  { month: "Jun", preBookings: 67, confirmed: 58 },
]

const payrollTrendData = [
  { month: "Jan", amount: 45000 },
  { month: "Feb", amount: 48000 },
  { month: "Mar", amount: 52000 },
  { month: "Apr", amount: 49000 },
  { month: "May", amount: 51000 },
  { month: "Jun", amount: 53000 },
]

const chamberData = [
  { name: "Chamber A", occupancy: 85, temperature: -18, status: "normal" },
  { name: "Chamber B", occupancy: 92, temperature: -20, status: "warning" },
  { name: "Chamber C", occupancy: 78, temperature: -19, status: "normal" },
  { name: "Chamber D", occupancy: 95, temperature: -17, status: "critical" },
]

const queueData = [
  { hour: "8AM", length: 5 },
  { hour: "10AM", length: 12 },
  { hour: "12PM", length: 18 },
  { hour: "2PM", length: 15 },
  { hour: "4PM", length: 8 },
  { hour: "6PM", length: 3 },
]

const expenseData = [
  { category: "Payroll", amount: 53000, color: "#15803d" },
  { category: "Utilities", amount: 18000, color: "#84cc16" },
  { category: "Maintenance", amount: 12000, color: "#f59e0b" },
  { category: "Transport", amount: 8000, color: "#dc2626" },
]

export default function ColdStorageDashboard() {
  const [activeTab, setActiveTab] = useState("overview")
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const navigationItems = [
    { id: "overview", label: "Dashboard", icon: Home },
    { id: "booking", label: "Booking Management", icon: BookOpen },
    { id: "payroll", label: "Payroll", icon: CreditCard },
    { id: "queue", label: "Queue Management", icon: Timer },
    { id: "chamber", label: "Chamber Management", icon: Warehouse },
    { id: "delivery", label: "Delivery & Gatepass", icon: TruckIcon },
    { id: "accounts", label: "Accounts", icon: BarChart3 },
    { id: "users", label: "User Management", icon: Users },
    { id: "temperature", label: "Temperature Monitor", icon: Thermometer },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Sidebar */}
      <div
        className={`fixed left-0 top-0 h-full bg-sidebar border-r border-sidebar-border transition-all duration-300 ${sidebarOpen ? "w-64" : "w-16"} z-50`}
      >
        <div className="p-4">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Warehouse className="w-5 h-5 text-primary-foreground" />
            </div>
            {sidebarOpen && (
              <div>
                <h1 className="font-bold text-lg text-sidebar-foreground">ColdStore</h1>
                <p className="text-xs text-muted-foreground">Management System</p>
              </div>
            )}
          </div>

          <nav className="space-y-2">
            {navigationItems.map((item) => {
              const Icon = item.icon
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                    activeTab === item.id
                      ? "bg-sidebar-primary text-sidebar-primary-foreground"
                      : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  {sidebarOpen && <span className="text-sm font-medium">{item.label}</span>}
                </button>
              )
            })}
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className={`transition-all duration-300 ${sidebarOpen ? "ml-64" : "ml-16"}`}>
        {/* Header */}
        <header className="bg-card border-b border-border p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" onClick={() => setSidebarOpen(!sidebarOpen)}>
                <Menu className="w-5 h-5" />
              </Button>
              <div>
                <h2 className="text-xl font-bold text-foreground">
                  {navigationItems.find((item) => item.id === activeTab)?.label}
                </h2>
                <p className="text-sm text-muted-foreground">
                  {new Date().toLocaleDateString("en-US", {
                    weekday: "long",
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm">
                <Search className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="sm">
                <Bell className="w-5 h-5" />
              </Button>
              <Avatar>
                <AvatarImage src="/placeholder.svg?height=32&width=32" />
                <AvatarFallback>JD</AvatarFallback>
              </Avatar>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="p-6">
          {activeTab === "overview" && (
            <div className="space-y-6">
              {/* KPI Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Active Bookings</CardTitle>
                    <BookOpen className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">142</div>
                    <p className="text-xs text-muted-foreground">+12% from last month</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Chamber Utilization</CardTitle>
                    <Warehouse className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">87.5%</div>
                    <Progress value={87.5} className="mt-2" />
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Queue Length</CardTitle>
                    <Timer className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">8</div>
                    <p className="text-xs text-muted-foreground">Avg wait: 15 mins</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Daily Revenue</CardTitle>
                    <DollarSign className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">₹45,230</div>
                    <p className="text-xs text-muted-foreground">+8% from yesterday</p>
                  </CardContent>
                </Card>
              </div>

              {/* Charts Section */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Booking Trends</CardTitle>
                    <CardDescription>Pre-bookings vs Confirmed bookings</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={bookingTrendData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Bar dataKey="preBookings" fill="hsl(var(--chart-1))" name="Pre-bookings" />
                        <Bar dataKey="confirmed" fill="hsl(var(--chart-2))" name="Confirmed" />
                      </BarChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Queue Management</CardTitle>
                    <CardDescription>Daily queue length pattern</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={queueData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="hour" />
                        <YAxis />
                        <Tooltip />
                        <Line type="monotone" dataKey="length" stroke="hsl(var(--chart-1))" strokeWidth={2} />
                      </LineChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </div>

              {/* Chamber Status & Alerts */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card className="lg:col-span-2">
                  <CardHeader>
                    <CardTitle>Chamber Status</CardTitle>
                    <CardDescription>Real-time chamber occupancy and temperature</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {chamberData.map((chamber) => (
                        <div key={chamber.name} className="flex items-center justify-between p-4 border rounded-lg">
                          <div className="flex items-center gap-4">
                            <div
                              className={`w-3 h-3 rounded-full ${
                                chamber.status === "normal"
                                  ? "bg-green-500"
                                  : chamber.status === "warning"
                                    ? "bg-yellow-500"
                                    : "bg-red-500"
                              }`}
                            />
                            <div>
                              <h4 className="font-medium">{chamber.name}</h4>
                              <p className="text-sm text-muted-foreground">{chamber.temperature}°C</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="font-medium">{chamber.occupancy}%</div>
                            <Progress value={chamber.occupancy} className="w-20 mt-1" />
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>System Alerts</CardTitle>
                    <CardDescription>Recent notifications</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Alert>
                      <AlertTriangle className="h-4 w-4" />
                      <AlertTitle>Chamber B Warning</AlertTitle>
                      <AlertDescription>Occupancy at 92% - consider redistribution</AlertDescription>
                    </Alert>

                    <Alert>
                      <AlertTriangle className="h-4 w-4" />
                      <AlertTitle>Payment Overdue</AlertTitle>
                      <AlertDescription>Customer ABC Corp - ₹15,000 pending</AlertDescription>
                    </Alert>

                    <Alert>
                      <CheckCircle className="h-4 w-4" />
                      <AlertTitle>Delivery Completed</AlertTitle>
                      <AlertDescription>Booking #1234 successfully delivered</AlertDescription>
                    </Alert>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}

          {activeTab === "booking" && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-lg font-semibold">Booking Management</h3>
                  <p className="text-muted-foreground">Manage pre-bookings and confirmed bookings</p>
                </div>
                <Button>New Booking</Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Pending Pre-bookings</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold">23</div>
                    <p className="text-sm text-muted-foreground">Awaiting approval</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Active Bookings</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold">142</div>
                    <p className="text-sm text-muted-foreground">Currently in storage</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Expiring Soon</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-destructive">7</div>
                    <p className="text-sm text-muted-foreground">Within 3 days</p>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Recent Bookings</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[1, 2, 3, 4, 5].map((booking) => (
                      <div key={booking} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center gap-4">
                          <Avatar>
                            <AvatarFallback>C{booking}</AvatarFallback>
                          </Avatar>
                          <div>
                            <h4 className="font-medium">Customer {booking}</h4>
                            <p className="text-sm text-muted-foreground">Booking #BK00{booking}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <Badge variant={booking <= 2 ? "default" : "secondary"}>
                            {booking <= 2 ? "Active" : "Pending"}
                          </Badge>
                          <p className="text-sm text-muted-foreground mt-1">Chamber A</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === "payroll" && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-lg font-semibold">Payroll Management</h3>
                  <p className="text-muted-foreground">Employee salary and attendance tracking</p>
                </div>
                <Button>Process Payroll</Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Monthly Expense</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold">₹53,000</div>
                    <p className="text-sm text-muted-foreground">+8% from last month</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Pending Disbursements</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-destructive">5</div>
                    <p className="text-sm text-muted-foreground">Employees waiting</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Attendance Rate</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold">94%</div>
                    <Progress value={94} className="mt-2" />
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Payroll Trend</CardTitle>
                  <CardDescription>Monthly payroll expenses</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={payrollTrendData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip formatter={(value) => [`₹${value}`, "Amount"]} />
                      <Line type="monotone" dataKey="amount" stroke="hsl(var(--chart-1))" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === "accounts" && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-lg font-semibold">Accounts & Expenses</h3>
                  <p className="text-muted-foreground">Financial overview and expense tracking</p>
                </div>
                <Button>Add Expense</Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Total Income</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-green-600">₹2,45,000</div>
                    <p className="text-sm text-muted-foreground">This month</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Total Expenses</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-red-600">₹91,000</div>
                    <p className="text-sm text-muted-foreground">This month</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Net Profit</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold">₹1,54,000</div>
                    <p className="text-sm text-muted-foreground">62.9% margin</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Outstanding</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-yellow-600">₹23,500</div>
                    <p className="text-sm text-muted-foreground">Receivables</p>
                  </CardContent>
                </Card>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Expense Breakdown</CardTitle>
                    <CardDescription>Current month expenses by category</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <PieChart>
                        <Pie
                          data={expenseData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="amount"
                        >
                          {expenseData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip formatter={(value) => [`₹${value}`, "Amount"]} />
                      </PieChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Recent Transactions</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[
                        { type: "income", desc: "Storage Payment - ABC Corp", amount: "+₹15,000" },
                        { type: "expense", desc: "Electricity Bill", amount: "-₹8,500" },
                        { type: "income", desc: "Booking Fee - XYZ Ltd", amount: "+₹12,000" },
                        { type: "expense", desc: "Equipment Maintenance", amount: "-₹5,200" },
                        { type: "income", desc: "Late Fee Collection", amount: "+₹2,500" },
                      ].map((transaction, index) => (
                        <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                          <div>
                            <p className="font-medium">{transaction.desc}</p>
                            <p className="text-sm text-muted-foreground">{new Date().toLocaleDateString()}</p>
                          </div>
                          <div
                            className={`font-bold ${transaction.type === "income" ? "text-green-600" : "text-red-600"}`}
                          >
                            {transaction.amount}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}

          {/* Other tabs would follow similar patterns */}
          {activeTab === "queue" && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-lg font-semibold">Queue Management</h3>
                  <p className="text-muted-foreground">Manage vehicle queue and processing</p>
                </div>
                <Button>
                  <Plus className="w-4 h-4 mr-2" />
                  Add to Queue
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Current Queue</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold">8</div>
                    <p className="text-sm text-muted-foreground">Vehicles waiting</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Average Wait</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold">15</div>
                    <p className="text-sm text-muted-foreground">Minutes</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Processed Today</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold">42</div>
                    <p className="text-sm text-muted-foreground">Vehicles</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Processing Rate</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold">3.2</div>
                    <p className="text-sm text-muted-foreground">Vehicles/hour</p>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Current Queue Status</CardTitle>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Token #</TableHead>
                        <TableHead>Vehicle No.</TableHead>
                        <TableHead>Driver</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead>Wait Time</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {[
                        {
                          token: "Q001",
                          vehicle: "MH12AB1234",
                          driver: "Raj Kumar",
                          type: "Loading",
                          wait: "5 mins",
                          status: "Processing",
                        },
                        {
                          token: "Q002",
                          vehicle: "GJ05CD5678",
                          driver: "Amit Shah",
                          type: "Unloading",
                          wait: "12 mins",
                          status: "Waiting",
                        },
                        {
                          token: "Q003",
                          vehicle: "KA03EF9012",
                          driver: "Suresh Babu",
                          type: "Loading",
                          wait: "18 mins",
                          status: "Waiting",
                        },
                        {
                          token: "Q004",
                          vehicle: "TN07GH3456",
                          driver: "Ravi Kumar",
                          type: "Unloading",
                          wait: "25 mins",
                          status: "Waiting",
                        },
                      ].map((item) => (
                        <TableRow key={item.token}>
                          <TableCell className="font-medium">{item.token}</TableCell>
                          <TableCell>{item.vehicle}</TableCell>
                          <TableCell>{item.driver}</TableCell>
                          <TableCell>
                            <Badge variant={item.type === "Loading" ? "default" : "secondary"}>{item.type}</Badge>
                          </TableCell>
                          <TableCell>{item.wait}</TableCell>
                          <TableCell>
                            <Badge variant={item.status === "Processing" ? "default" : "outline"}>{item.status}</Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex gap-2">
                              <Button size="sm" variant="outline">
                                <Eye className="w-4 h-4" />
                              </Button>
                              <Button size="sm" variant="outline">
                                <Edit className="w-4 h-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === "chamber" && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-lg font-semibold">Chamber Management</h3>
                  <p className="text-muted-foreground">Monitor and manage storage chambers</p>
                </div>
                <Button>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Chamber
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {chamberData.map((chamber) => (
                  <Card key={chamber.name}>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-lg">{chamber.name}</CardTitle>
                        <div
                          className={`w-3 h-3 rounded-full ${
                            chamber.status === "normal"
                              ? "bg-green-500"
                              : chamber.status === "warning"
                                ? "bg-yellow-500"
                                : "bg-red-500"
                          }`}
                        />
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <div className="flex justify-between text-sm">
                          <span>Occupancy</span>
                          <span>{chamber.occupancy}%</span>
                        </div>
                        <Progress value={chamber.occupancy} className="mt-1" />
                      </div>
                      <div className="flex items-center gap-2">
                        <Thermometer className="w-4 h-4 text-blue-500" />
                        <span className="text-sm">{chamber.temperature}°C</span>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                          <Eye className="w-4 h-4 mr-1" />
                          View
                        </Button>
                        <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                          <Edit className="w-4 h-4 mr-1" />
                          Edit
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Chamber Allocation</CardTitle>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Chamber</TableHead>
                        <TableHead>Customer</TableHead>
                        <TableHead>Product</TableHead>
                        <TableHead>Quantity</TableHead>
                        <TableHead>Entry Date</TableHead>
                        <TableHead>Expected Exit</TableHead>
                        <TableHead>Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {[
                        {
                          chamber: "Chamber A",
                          customer: "ABC Corp",
                          product: "Frozen Vegetables",
                          qty: "500 kg",
                          entry: "2024-01-15",
                          exit: "2024-02-15",
                          status: "Active",
                        },
                        {
                          chamber: "Chamber A",
                          customer: "XYZ Ltd",
                          product: "Ice Cream",
                          qty: "200 kg",
                          entry: "2024-01-18",
                          exit: "2024-02-18",
                          status: "Active",
                        },
                        {
                          chamber: "Chamber B",
                          customer: "PQR Foods",
                          product: "Meat Products",
                          qty: "800 kg",
                          entry: "2024-01-20",
                          exit: "2024-02-20",
                          status: "Active",
                        },
                      ].map((item, index) => (
                        <TableRow key={index}>
                          <TableCell className="font-medium">{item.chamber}</TableCell>
                          <TableCell>{item.customer}</TableCell>
                          <TableCell>{item.product}</TableCell>
                          <TableCell>{item.qty}</TableCell>
                          <TableCell>{item.entry}</TableCell>
                          <TableCell>{item.exit}</TableCell>
                          <TableCell>
                            <Badge variant="default">{item.status}</Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === "delivery" && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-lg font-semibold">Delivery & Gatepass</h3>
                  <p className="text-muted-foreground">Manage deliveries and gate passes</p>
                </div>
                <Button>
                  <Plus className="w-4 h-4 mr-2" />
                  Create Gatepass
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Pending Deliveries</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold">12</div>
                    <p className="text-sm text-muted-foreground">Ready for dispatch</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>In Transit</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold">8</div>
                    <p className="text-sm text-muted-foreground">On the way</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Delivered Today</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold">25</div>
                    <p className="text-sm text-muted-foreground">Completed</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Delivery Rate</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold">96%</div>
                    <p className="text-sm text-muted-foreground">On-time delivery</p>
                  </CardContent>
                </Card>
              </div>

              <Tabs defaultValue="pending" className="space-y-4">
                <TabsList>
                  <TabsTrigger value="pending">Pending</TabsTrigger>
                  <TabsTrigger value="transit">In Transit</TabsTrigger>
                  <TabsTrigger value="delivered">Delivered</TabsTrigger>
                </TabsList>

                <TabsContent value="pending">
                  <Card>
                    <CardHeader>
                      <CardTitle>Pending Deliveries</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Gatepass #</TableHead>
                            <TableHead>Customer</TableHead>
                            <TableHead>Product</TableHead>
                            <TableHead>Quantity</TableHead>
                            <TableHead>Destination</TableHead>
                            <TableHead>Priority</TableHead>
                            <TableHead>Actions</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {[
                            {
                              id: "GP001",
                              customer: "ABC Corp",
                              product: "Frozen Vegetables",
                              qty: "500 kg",
                              dest: "Mumbai",
                              priority: "High",
                            },
                            {
                              id: "GP002",
                              customer: "XYZ Ltd",
                              product: "Ice Cream",
                              qty: "200 kg",
                              dest: "Pune",
                              priority: "Medium",
                            },
                            {
                              id: "GP003",
                              customer: "PQR Foods",
                              product: "Meat Products",
                              qty: "300 kg",
                              dest: "Delhi",
                              priority: "Low",
                            },
                          ].map((item) => (
                            <TableRow key={item.id}>
                              <TableCell className="font-medium">{item.id}</TableCell>
                              <TableCell>{item.customer}</TableCell>
                              <TableCell>{item.product}</TableCell>
                              <TableCell>{item.qty}</TableCell>
                              <TableCell>{item.dest}</TableCell>
                              <TableCell>
                                <Badge
                                  variant={
                                    item.priority === "High"
                                      ? "destructive"
                                      : item.priority === "Medium"
                                        ? "default"
                                        : "secondary"
                                  }
                                >
                                  {item.priority}
                                </Badge>
                              </TableCell>
                              <TableCell>
                                <div className="flex gap-2">
                                  <Button size="sm" variant="outline">
                                    <TruckIcon className="w-4 h-4" />
                                  </Button>
                                  <Button size="sm" variant="outline">
                                    <FileText className="w-4 h-4" />
                                  </Button>
                                </div>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="transit">
                  <Card>
                    <CardHeader>
                      <CardTitle>In Transit Deliveries</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {[
                          {
                            id: "GP004",
                            customer: "DEF Corp",
                            vehicle: "MH12AB1234",
                            driver: "Raj Kumar",
                            eta: "2 hours",
                          },
                          {
                            id: "GP005",
                            customer: "GHI Ltd",
                            vehicle: "GJ05CD5678",
                            driver: "Amit Shah",
                            eta: "4 hours",
                          },
                        ].map((item) => (
                          <div key={item.id} className="flex items-center justify-between p-4 border rounded-lg">
                            <div className="flex items-center gap-4">
                              <TruckIcon className="w-8 h-8 text-blue-500" />
                              <div>
                                <h4 className="font-medium">
                                  {item.id} - {item.customer}
                                </h4>
                                <p className="text-sm text-muted-foreground">
                                  {item.vehicle} • {item.driver}
                                </p>
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="font-medium">ETA: {item.eta}</div>
                              <Button size="sm" variant="outline" className="mt-2 bg-transparent">
                                <MapPin className="w-4 h-4 mr-1" />
                                Track
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="delivered">
                  <Card>
                    <CardHeader>
                      <CardTitle>Recent Deliveries</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {[
                          { id: "GP006", customer: "JKL Corp", delivered: "2 hours ago", rating: "5/5" },
                          { id: "GP007", customer: "MNO Ltd", delivered: "4 hours ago", rating: "4/5" },
                          { id: "GP008", customer: "PQR Foods", delivered: "6 hours ago", rating: "5/5" },
                        ].map((item) => (
                          <div key={item.id} className="flex items-center justify-between p-4 border rounded-lg">
                            <div className="flex items-center gap-4">
                              <CheckCircle className="w-8 h-8 text-green-500" />
                              <div>
                                <h4 className="font-medium">
                                  {item.id} - {item.customer}
                                </h4>
                                <p className="text-sm text-muted-foreground">Delivered {item.delivered}</p>
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="font-medium">Rating: {item.rating}</div>
                              <Badge variant="outline" className="mt-1">
                                Completed
                              </Badge>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>
          )}

          {activeTab === "users" && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-lg font-semibold">User Management</h3>
                  <p className="text-muted-foreground">Manage system users and permissions</p>
                </div>
                <Button>
                  <Plus className="w-4 h-4 mr-2" />
                  Add User
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Total Users</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold">24</div>
                    <p className="text-sm text-muted-foreground">Active accounts</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Admins</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold">3</div>
                    <p className="text-sm text-muted-foreground">Full access</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Operators</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold">15</div>
                    <p className="text-sm text-muted-foreground">Limited access</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Viewers</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold">6</div>
                    <p className="text-sm text-muted-foreground">Read-only</p>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>User List</CardTitle>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>User</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>Role</TableHead>
                        <TableHead>Department</TableHead>
                        <TableHead>Last Login</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {[
                        {
                          name: "John Doe",
                          email: "john@company.com",
                          role: "Admin",
                          dept: "Management",
                          login: "2 hours ago",
                          status: "Active",
                        },
                        {
                          name: "Jane Smith",
                          email: "jane@company.com",
                          role: "Operator",
                          dept: "Operations",
                          login: "1 hour ago",
                          status: "Active",
                        },
                        {
                          name: "Mike Johnson",
                          email: "mike@company.com",
                          role: "Viewer",
                          dept: "Accounts",
                          login: "1 day ago",
                          status: "Active",
                        },
                        {
                          name: "Sarah Wilson",
                          email: "sarah@company.com",
                          role: "Operator",
                          dept: "Operations",
                          login: "3 hours ago",
                          status: "Inactive",
                        },
                      ].map((user, index) => (
                        <TableRow key={index}>
                          <TableCell>
                            <div className="flex items-center gap-3">
                              <Avatar>
                                <AvatarFallback>
                                  {user.name
                                    .split(" ")
                                    .map((n) => n[0])
                                    .join("")}
                                </AvatarFallback>
                              </Avatar>
                              <span className="font-medium">{user.name}</span>
                            </div>
                          </TableCell>
                          <TableCell>{user.email}</TableCell>
                          <TableCell>
                            <Badge
                              variant={
                                user.role === "Admin"
                                  ? "destructive"
                                  : user.role === "Operator"
                                    ? "default"
                                    : "secondary"
                              }
                            >
                              {user.role}
                            </Badge>
                          </TableCell>
                          <TableCell>{user.dept}</TableCell>
                          <TableCell>{user.login}</TableCell>
                          <TableCell>
                            <Badge variant={user.status === "Active" ? "default" : "outline"}>{user.status}</Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex gap-2">
                              <Button size="sm" variant="outline">
                                <Edit className="w-4 h-4" />
                              </Button>
                              <Button size="sm" variant="outline">
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === "temperature" && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-lg font-semibold">Temperature Monitoring</h3>
                  <p className="text-muted-foreground">Real-time temperature and humidity tracking</p>
                </div>
                <Button>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Sensor
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {chamberData.map((chamber) => (
                  <Card key={chamber.name}>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-lg">{chamber.name}</CardTitle>
                        <Thermometer
                          className={`w-5 h-5 ${chamber.status === "normal" ? "text-green-500" : chamber.status === "warning" ? "text-yellow-500" : "text-red-500"}`}
                        />
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="text-center">
                        <div className="text-3xl font-bold">{chamber.temperature}°C</div>
                        <p className="text-sm text-muted-foreground">Current Temperature</p>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Humidity</span>
                          <span>65%</span>
                        </div>
                        <Progress value={65} className="h-2" />
                      </div>
                      <div className="text-xs text-muted-foreground">Last updated: 2 mins ago</div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Temperature Trends (24h)</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart
                        data={[
                          { time: "00:00", temp: -18.5 },
                          { time: "04:00", temp: -18.2 },
                          { time: "08:00", temp: -18.8 },
                          { time: "12:00", temp: -18.1 },
                          { time: "16:00", temp: -18.6 },
                          { time: "20:00", temp: -18.3 },
                          { time: "24:00", temp: -18.7 },
                        ]}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="time" />
                        <YAxis />
                        <Tooltip />
                        <Line type="monotone" dataKey="temp" stroke="hsl(var(--chart-1))" strokeWidth={2} />
                      </LineChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Temperature Alerts</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Alert>
                      <AlertTriangle className="h-4 w-4" />
                      <AlertTitle>Chamber D Critical</AlertTitle>
                      <AlertDescription>Temperature rose to -15°C at 14:30</AlertDescription>
                    </Alert>

                    <Alert>
                      <AlertTriangle className="h-4 w-4" />
                      <AlertTitle>Sensor Malfunction</AlertTitle>
                      <AlertDescription>Chamber B sensor offline for 30 minutes</AlertDescription>
                    </Alert>

                    <Alert>
                      <CheckCircle className="h-4 w-4" />
                      <AlertTitle>Temperature Normalized</AlertTitle>
                      <AlertDescription>Chamber A back to optimal range</AlertDescription>
                    </Alert>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Sensor Status</CardTitle>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Sensor ID</TableHead>
                        <TableHead>Location</TableHead>
                        <TableHead>Temperature</TableHead>
                        <TableHead>Humidity</TableHead>
                        <TableHead>Battery</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Last Update</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {[
                        {
                          id: "TEMP001",
                          location: "Chamber A",
                          temp: "-18.5°C",
                          humidity: "65%",
                          battery: "85%",
                          status: "Online",
                          update: "2 mins ago",
                        },
                        {
                          id: "TEMP002",
                          location: "Chamber B",
                          temp: "-20.1°C",
                          humidity: "62%",
                          battery: "92%",
                          status: "Online",
                          update: "1 min ago",
                        },
                        {
                          id: "TEMP003",
                          location: "Chamber C",
                          temp: "-19.2°C",
                          humidity: "68%",
                          battery: "78%",
                          status: "Online",
                          update: "3 mins ago",
                        },
                        {
                          id: "TEMP004",
                          location: "Chamber D",
                          temp: "-17.8°C",
                          humidity: "70%",
                          battery: "45%",
                          status: "Warning",
                          update: "5 mins ago",
                        },
                      ].map((sensor) => (
                        <TableRow key={sensor.id}>
                          <TableCell className="font-medium">{sensor.id}</TableCell>
                          <TableCell>{sensor.location}</TableCell>
                          <TableCell>{sensor.temp}</TableCell>
                          <TableCell>{sensor.humidity}</TableCell>
                          <TableCell>{sensor.battery}</TableCell>
                          <TableCell>
                            <Badge variant={sensor.status === "Online" ? "default" : "destructive"}>
                              {sensor.status}
                            </Badge>
                          </TableCell>
                          <TableCell>{sensor.update}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab !== "overview" &&
            activeTab !== "booking" &&
            activeTab !== "payroll" &&
            activeTab !== "accounts" &&
            activeTab !== "queue" &&
            activeTab !== "chamber" &&
            activeTab !== "delivery" &&
            activeTab !== "users" &&
            activeTab !== "temperature" && (
              <div className="flex items-center justify-center h-64">
                <div className="text-center">
                  <h3 className="text-lg font-semibold mb-2">
                    {navigationItems.find((item) => item.id === activeTab)?.label}
                  </h3>
                  <p className="text-muted-foreground">This module is under development</p>
                </div>
              </div>
            )}
        </main>
      </div>
    </div>
  )
}
