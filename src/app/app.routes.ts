import { Routes } from "@angular/router";
import { AsyncDemoComponent } from "./pages/async-demo/async-demo";
import { CallApiComponent } from "./pages/call-api/call-api";
import { PostputComponent } from "./pages/postput/postput";

export const routes: Routes = [
    {path: '', component: AsyncDemoComponent },
    {path: 'callapi',component:CallApiComponent},
    {path: 'postput',component:PostputComponent}
];