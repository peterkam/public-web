targetScope = 'resourceGroup'

@description('Name of the personal Static Web App.')
param staticWebAppName string = 'peterkam-web'

@allowed(['westeurope'])
param location string = 'westeurope'

resource site 'Microsoft.Web/staticSites@2023-12-01' = {
  name: staticWebAppName
  location: location
  sku: {
    name: 'Free'
    tier: 'Free'
  }
  tags: { project: 'peterkam-web' }
  properties: {
    provider: 'Custom'
    buildProperties: {
      appLocation: '.'
      apiLocation: 'api'
      outputLocation: 'dist/peterkam-web/browser'
    }
  }
}

output hostname string = site.properties.defaultHostname
output resourceId string = site.id
