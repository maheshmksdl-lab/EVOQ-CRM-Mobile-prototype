import { ReactNode } from "react";
import * as H from "./home"; import * as L from "./leads"; import * as D from "./deals"; import * as R from "./records"; import * as T from "./tasks"; import * as M from "./misc";

export interface ScreenDef { id: string; name: string; group: string; el: (p: any) => ReactNode; demo?: any }
const s = (id: string, name: string, group: string, el: (p: any) => ReactNode, demo?: any): ScreenDef => ({ id, name, group, el, demo });
export const SCREENS: ScreenDef[] = [
  s("AU-01", "Splash", "Auth", () => <H.Splash />), s("AU-02", "Login", "Auth", () => <H.Login />), s("AU-03", "Register", "Auth", () => <H.Register />), s("AU-04", "Forgot password", "Auth", () => <H.Forgot />),
  s("DB-01", "Dashboard", "Dashboard", () => <H.Dashboard />),
  s("GL-02", "Global search", "Global", () => <H.GlobalSearch />), s("GL-03", "Notifications", "Global", () => <H.Notifications />), s("GL-04", "Profile", "Global", () => <H.Profile />),
  s("LD-01", "Leads list", "Leads", () => <L.LeadsList />), s("LD-06", "Lead detail", "Leads", p => <L.LeadDetail p={p} />, 3), s("LD-08", "New lead", "Leads", () => <L.LeadForm />),
  s("LD-09", "Edit lead", "Leads", p => <L.LeadEdit p={p} />, 3), s("LD-10", "Convert lead", "Leads", p => <L.ConvertLead p={p} />, 3),
  s("DL-01", "Deals list", "Deals", () => <D.DealsList />), s("DL-02", "Deal detail", "Deals", p => <D.DealDetail p={p} />, 2), s("DL-03", "New deal", "Deals", () => <D.DealForm />), s("DL-04", "Edit deal", "Deals", p => <D.DealEdit p={p} />, 2),
  s("CT-01", "Contacts list", "Contacts", () => <R.ContactsList />), s("CT-02", "Contact detail", "Contacts", p => <R.ContactDetail p={p} />, 1), s("CT-03", "New contact", "Contacts", () => <R.ContactForm />), s("CT-04", "Edit contact", "Contacts", p => <R.ContactEdit p={p} />, 1),
  s("AC-01", "Accounts list", "Accounts", () => <R.AccountsList />), s("AC-02", "Account detail", "Accounts", p => <R.AccountDetail p={p} />, 4), s("AC-03", "New account", "Accounts", () => <R.AccountForm />), s("AC-04", "Edit account", "Accounts", p => <R.AccountEdit p={p} />, 4),
  s("TK-01", "Tasks list", "Tasks", () => <T.TasksList />), s("TK-06", "Task detail", "Tasks", p => <T.TaskDetail p={p} />, 3), s("TK-07", "Edit task", "Tasks", p => <T.TaskEdit p={p} />, 3), s("TK-08", "New task", "Tasks", p => <T.TaskForm p={p} />),
  s("RP-01", "Reports list", "Reports", () => <M.ReportsList />), s("RP-02", "Report view", "Reports", p => <M.ReportView p={p} />, "r1"), s("RP-03", "New report", "Reports", () => <M.ReportForm />), s("RP-04", "Edit report", "Reports", p => <M.ReportEdit p={p} />, "r1"),
  s("CM-01", "Customer Comms", "Comms", () => <M.Comms />),
  s("ST-01", "Settings", "Settings", () => <M.SettingsHome />), s("ST-personal", "Personal settings", "Settings", () => <M.PersonalSettings />), s("ST-themes", "Themes", "Settings", () => <M.ThemesSettings />),
  s("ST-homepage", "Dashboard customization", "Settings", () => <M.DashboardCustomization />), s("ST-users", "Users", "Settings", () => <M.UsersSettings />),
  s("ST-organization", "Organization", "Settings", () => <M.GenericSetting title="Organization" icon="Buildings" body="Organization profile is managed on the web." />),
  s("ST-roles", "Roles", "Settings", () => <M.GenericSetting title="Roles" icon="ShieldCheck" body="Role management is an admin task on the web." />),
  s("ST-permission", "Permissions", "Settings", () => <M.GenericSetting title="Permissions" icon="Lock" body="Permission management is an admin task on the web." />),
  s("ST-email", "Email channel", "Settings", () => <M.GenericSetting title="Email" icon="Envelope" body="Email channel setup is managed on the web." />),
  s("ST-modules", "Modules and Fields", "Settings", () => <M.GenericSetting title="Modules and Fields" icon="Cube" body="The layout and field editor needs drag-and-drop and is web-first." />),
  s("ST-import", "Import", "Settings", () => <M.GenericSetting title="Import" icon="UploadSimple" body="Bulk import is managed on the web." />),
  s("ST-export", "Export", "Settings", () => <M.GenericSetting title="Export" icon="DownloadSimple" body="Bulk export is managed on the web." />),
  s("ST-backup", "Data Backup", "Settings", () => <M.GenericSetting title="Data Backup" icon="HardDrive" body="Backups are managed on the web." />),
];
export const byId = Object.fromEntries(SCREENS.map(x => [x.id, x]));
