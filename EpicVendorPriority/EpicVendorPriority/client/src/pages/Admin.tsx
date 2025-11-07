import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Settings, Bell, Database, Users, Mail } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Admin() {
  const { toast } = useToast();
  const [settings, setSettings] = useState({
    emailNotifications: true,
    autoTierAssignment: true,
    weeklyReports: false,
    criticalAlerts: true,
    defaultFeedFrequency: "Daily",
    minimumScore: "50",
    tierAThreshold: "95",
    tierBThreshold: "85",
    tierCThreshold: "70"
  });

  const handleSave = () => {
    console.log("Saving settings:", settings);
    toast({
      title: "Settings Updated",
      description: "Your configuration has been saved successfully.",
    });
  };

  const handleReset = () => {
    console.log("Resetting to defaults");
    toast({
      title: "Settings Reset",
      description: "All settings have been reset to default values.",
      variant: "destructive"
    });
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="hover-elevate cursor-pointer" data-testid="card-system-settings">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 gap-2">
            <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
              System
            </CardTitle>
            <Settings className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">Configuration</p>
          </CardContent>
        </Card>
        <Card className="hover-elevate cursor-pointer" data-testid="card-notifications">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 gap-2">
            <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
              Notifications
            </CardTitle>
            <Bell className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">Alert Settings</p>
          </CardContent>
        </Card>
        <Card className="hover-elevate cursor-pointer" data-testid="card-data-management">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 gap-2">
            <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
              Data
            </CardTitle>
            <Database className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">Import/Export</p>
          </CardContent>
        </Card>
        <Card className="hover-elevate cursor-pointer" data-testid="card-user-management">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 gap-2">
            <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
              Users
            </CardTitle>
            <Users className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">Access Control</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-xl font-semibold">General Settings</CardTitle>
          <CardDescription>
            Configure system-wide preferences and defaults
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <Bell className="h-5 w-5" />
              Notifications
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="email-notifications">Email Notifications</Label>
                  <p className="text-sm text-muted-foreground">
                    Receive updates via email
                  </p>
                </div>
                <Switch
                  id="email-notifications"
                  checked={settings.emailNotifications}
                  onCheckedChange={(checked) => setSettings({ ...settings, emailNotifications: checked })}
                  data-testid="switch-email-notifications"
                />
              </div>
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="weekly-reports">Weekly Reports</Label>
                  <p className="text-sm text-muted-foreground">
                    Automated weekly performance summaries
                  </p>
                </div>
                <Switch
                  id="weekly-reports"
                  checked={settings.weeklyReports}
                  onCheckedChange={(checked) => setSettings({ ...settings, weeklyReports: checked })}
                  data-testid="switch-weekly-reports"
                />
              </div>
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="critical-alerts">Critical Alerts</Label>
                  <p className="text-sm text-muted-foreground">
                    Immediate notifications for urgent issues
                  </p>
                </div>
                <Switch
                  id="critical-alerts"
                  checked={settings.criticalAlerts}
                  onCheckedChange={(checked) => setSettings({ ...settings, criticalAlerts: checked })}
                  data-testid="switch-critical-alerts"
                />
              </div>
            </div>
          </div>

          <Separator />

          <div className="space-y-4">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <Settings className="h-5 w-5" />
              Tier Segmentation
            </h3>
            <div className="bg-muted/50 p-4 rounded-md space-y-2">
              <p className="text-sm font-medium">Tier Distribution (200 carriers)</p>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• <span className="font-semibold text-green-600 dark:text-green-400">Tier A</span>: Top 5% (10 carriers) - Monthly meetings</li>
                <li>• <span className="font-semibold text-blue-600 dark:text-blue-400">Tier B</span>: Next 10% (20 carriers) - Quarterly emails</li>
                <li>• <span className="font-semibold text-yellow-600 dark:text-yellow-400">Tier C</span>: Next 20% (40 carriers) - Personal KPI emails</li>
                <li>• <span className="font-semibold text-gray-600 dark:text-gray-400">Tier D</span>: Remaining 65% (130 carriers) - Newsletters</li>
              </ul>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="minimum-score">Minimum Score (%)</Label>
                <Input
                  id="minimum-score"
                  type="number"
                  value={settings.minimumScore}
                  onChange={(e) => setSettings({ ...settings, minimumScore: e.target.value })}
                  data-testid="input-minimum-score"
                />
                <p className="text-xs text-muted-foreground">
                  Carriers below this score will be flagged
                </p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="auto-tier">Auto Tier Assignment</Label>
                  <Switch
                    id="auto-tier"
                    checked={settings.autoTierAssignment}
                    onCheckedChange={(checked) => setSettings({ ...settings, autoTierAssignment: checked })}
                    data-testid="switch-auto-tier"
                  />
                </div>
                <p className="text-xs text-muted-foreground">
                  Automatically assign tiers based on performance
                </p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="tierA-threshold">Tier A Threshold (%)</Label>
                <Input
                  id="tierA-threshold"
                  type="number"
                  value={settings.tierAThreshold}
                  onChange={(e) => setSettings({ ...settings, tierAThreshold: e.target.value })}
                  data-testid="input-tierA-threshold"
                />
                <p className="text-xs text-muted-foreground">Score ≥ 95% for Tier A</p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="tierB-threshold">Tier B Threshold (%)</Label>
                <Input
                  id="tierB-threshold"
                  type="number"
                  value={settings.tierBThreshold}
                  onChange={(e) => setSettings({ ...settings, tierBThreshold: e.target.value })}
                  data-testid="input-tierB-threshold"
                />
                <p className="text-xs text-muted-foreground">Score ≥ 85% for Tier B</p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="tierC-threshold">Tier C Threshold (%)</Label>
                <Input
                  id="tierC-threshold"
                  type="number"
                  value={settings.tierCThreshold}
                  onChange={(e) => setSettings({ ...settings, tierCThreshold: e.target.value })}
                  data-testid="input-tierC-threshold"
                />
                <p className="text-xs text-muted-foreground">Score ≥ 70% for Tier C</p>
              </div>
            </div>
          </div>

          <Separator />

          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={handleReset} data-testid="button-reset">
              Reset to Defaults
            </Button>
            <Button onClick={handleSave} data-testid="button-save">
              Save Changes
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-xl font-semibold flex items-center gap-2">
            <Mail className="h-5 w-5" />
            Contact Information
          </CardTitle>
          <CardDescription>
            Update system administrator contact details
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="admin-email">Admin Email</Label>
              <Input
                id="admin-email"
                type="email"
                placeholder="admin@epic.com"
                data-testid="input-admin-email"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="support-email">Support Email</Label>
              <Input
                id="support-email"
                type="email"
                placeholder="support@epic.com"
                data-testid="input-support-email"
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
