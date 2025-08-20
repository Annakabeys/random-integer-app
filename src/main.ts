import { bootstrapApplication } from '@angular/platform-browser'
import { provideCharts, withDefaultRegisterables } from 'ng2-charts'
import { provideHttpClient } from '@angular/common/http'
import { App } from './app/app.component'

bootstrapApplication(App, {
  providers: [
    provideHttpClient(),
    provideCharts(withDefaultRegisterables())
  ],
}).catch(err => console.error(err))
