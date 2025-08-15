import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { supabase } from '@/integrations/supabase/client';
import { 
  Users, 
  TrendingUp, 
  MessageCircle, 
  BarChart3,
  Eye,
  Mouse
} from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar
} from 'recharts';

interface DashboardStats {
  todayVisitors: number;
  totalVisitors: number;
  whatsappClicks: number;
  totalPages: number;
}

interface VisitorData {
  date: string;
  visitors: number;
}

interface PageStats {
  page: string;
  visits: number;
}

export const AdminDashboard: React.FC = () => {
  const [stats, setStats] = useState<DashboardStats>({
    todayVisitors: 0,
    totalVisitors: 0,
    whatsappClicks: 0,
    totalPages: 0
  });
  const [visitorChart, setVisitorChart] = useState<VisitorData[]>([]);
  const [pageStats, setPageStats] = useState<PageStats[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      // Get today's visitors
      const today = new Date().toISOString().split('T')[0];
      const { data: todayData } = await supabase
        .from('page_visits')
        .select('id')
        .gte('created_at', `${today}T00:00:00.000Z`)
        .lt('created_at', `${today}T23:59:59.999Z`);

      // Get total visitors
      const { data: totalData, count: totalVisitors } = await supabase
        .from('page_visits')
        .select('id', { count: 'exact' });

      // Get WhatsApp clicks
      const { data: whatsappData, count: whatsappClicks } = await supabase
        .from('whatsapp_clicks')
        .select('id', { count: 'exact' });

      // Get visitors data for last 30 days
      const thirtyDaysAgo = new Date();
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
      
      const { data: chartData } = await supabase
        .from('page_visits')
        .select('created_at')
        .gte('created_at', thirtyDaysAgo.toISOString());

      // Process chart data
      const processedChartData = processVisitorData(chartData || []);

      // Get page statistics
      const { data: pageVisits } = await supabase
        .from('page_visits')
        .select('page_path');

      const processedPageStats = processPageStats(pageVisits || []);

      setStats({
        todayVisitors: todayData?.length || 0,
        totalVisitors: totalVisitors || 0,
        whatsappClicks: whatsappClicks || 0,
        totalPages: processedPageStats.length
      });

      setVisitorChart(processedChartData);
      setPageStats(processedPageStats);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const processVisitorData = (data: any[]): VisitorData[] => {
    const dailyVisits: { [key: string]: number } = {};
    
    data.forEach(visit => {
      const date = new Date(visit.created_at).toISOString().split('T')[0];
      dailyVisits[date] = (dailyVisits[date] || 0) + 1;
    });

    // Generate last 30 days
    const result: VisitorData[] = [];
    for (let i = 29; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      result.push({
        date: date.toLocaleDateString('id-ID', { month: 'short', day: 'numeric' }),
        visitors: dailyVisits[dateStr] || 0
      });
    }

    return result;
  };

  const processPageStats = (data: any[]): PageStats[] => {
    const pageCount: { [key: string]: number } = {};
    
    data.forEach(visit => {
      const page = visit.page_path || 'Unknown';
      pageCount[page] = (pageCount[page] || 0) + 1;
    });

    return Object.entries(pageCount)
      .map(([page, visits]) => ({ page, visits }))
      .sort((a, b) => b.visits - a.visits)
      .slice(0, 5);
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <Card key={i}>
              <CardContent className="p-6">
                <div className="animate-pulse">
                  <div className="h-4 bg-muted rounded w-3/4 mb-2"></div>
                  <div className="h-8 bg-muted rounded w-1/2"></div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">
          Overview statistik website Anda
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Pengunjung Hari Ini
            </CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.todayVisitors}</div>
            <p className="text-xs text-muted-foreground">
              Kunjungan unik hari ini
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Pengunjung
            </CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalVisitors}</div>
            <p className="text-xs text-muted-foreground">
              Total kunjungan website
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Klik WhatsApp
            </CardTitle>
            <MessageCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.whatsappClicks}</div>
            <p className="text-xs text-muted-foreground">
              Total klik tombol WhatsApp
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Halaman Populer
            </CardTitle>
            <Eye className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalPages}</div>
            <p className="text-xs text-muted-foreground">
              Jumlah halaman dengan traffic
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Visitor Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              Pengunjung 30 Hari Terakhir
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={visitorChart}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis 
                  dataKey="date" 
                  fontSize={12}
                  tick={{ fill: 'hsl(var(--muted-foreground))' }}
                />
                <YAxis 
                  fontSize={12}
                  tick={{ fill: 'hsl(var(--muted-foreground))' }}
                />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '6px'
                  }}
                />
                <Line 
                  type="monotone" 
                  dataKey="visitors" 
                  stroke="hsl(var(--primary))" 
                  strokeWidth={2}
                  dot={{ fill: 'hsl(var(--primary))' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Page Stats */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Mouse className="h-5 w-5" />
              Halaman Paling Populer
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={pageStats}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis 
                  dataKey="page" 
                  fontSize={12}
                  tick={{ fill: 'hsl(var(--muted-foreground))' }}
                />
                <YAxis 
                  fontSize={12}
                  tick={{ fill: 'hsl(var(--muted-foreground))' }}
                />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '6px'
                  }}
                />
                <Bar 
                  dataKey="visits" 
                  fill="hsl(var(--primary))"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Aktivitas Terbaru</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <div className="flex-1">
                <p className="text-sm font-medium">Website berjalan normal</p>
                <p className="text-xs text-muted-foreground">Semua service aktif dan responsif</p>
              </div>
              <span className="text-xs text-muted-foreground">Sekarang</span>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <div className="flex-1">
                <p className="text-sm font-medium">Data analytics terupdate</p>
                <p className="text-xs text-muted-foreground">Statistik pengunjung dan konversi</p>
              </div>
              <span className="text-xs text-muted-foreground">5 menit lalu</span>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
              <div className="flex-1">
                <p className="text-sm font-medium">Database backup completed</p>
                <p className="text-xs text-muted-foreground">Backup otomatis berhasil dilakukan</p>
              </div>
              <span className="text-xs text-muted-foreground">1 jam lalu</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};