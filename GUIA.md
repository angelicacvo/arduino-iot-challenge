# 📘 GUÍA COMPLETA: Arduino IoT Challenge con NestJS

## 📋 Tabla de Contenido

1. [Épica: Desarrollo de plataforma IoT](#épica)
2. [Semana 1 - Fundamentos y Setup](#semana-1)
3. [Semana 2 - Autenticación OAuth2](#semana-2)
4. [Semana 3 - Procesamiento de Datos](#semana-3)
5. [Semana 4 - Frontend React](#semana-4)
6. [Documentación Swagger](#swagger)
7. [Recursos y Referencias](#recursos)

---

## 🎯 Épica: Desarrollo de plataforma IoT Arduino Cloud + NestJS

### Descripción:
Como desarrolladora backend principiante quiero construir una plataforma completa de monitoreo IoT consumiendo la API de Arduino Cloud desde un backend NestJS profesional, para demostrar mis habilidades en integración de APIs, procesamiento de datos en tiempo real y desarrollo full-stack.

### Objetivo General:
Desarrollar desde cero un sistema de monitoreo IoT que:
- ✅ Consuma datos de sensores desde Arduino Cloud API
- ✅ Procese y enriquezca información (promedios, tendencias, alertas)
- ✅ Exponga endpoints REST documentados con Swagger
- ✅ Visualice datos en un frontend React moderno

### Tecnologías principales:
- **Backend:** NestJS 10+, TypeScript, Axios, Swagger
- **Frontend:** React 18+, Vite, Recharts
- **Autenticación:** OAuth2 Client Credentials
- **Documentación:** OpenAPI/Swagger

---

## 📅 Semana 1 - Fundamentos de NestJS y análisis de Arduino Cloud API

### Descripción:
Como desarrolladora principiante en NestJS quiero entender la arquitectura del framework, crear el proyecto base y documentar completamente la API de Arduino Cloud para tener una base sólida antes de codear.

### Criterios de Aceptación:
- ✅ Proyecto creado con Nest CLI
- ✅ Estructura de carpetas modular
- ✅ Variables de entorno configuradas
- ✅ Documento docs/ARDUINO_API.md completo
- ✅ Credenciales de Arduino Cloud obtenidas
- ✅ Swagger configurado

### 📝 Tareas Detalladas:

#### Tarea 1.1: Instalación de NestJS CLI
⏱️ **Tiempo:** 30 minutos

**Pasos:**
```bash
npm install -g @nestjs/cli
nest new arduino-iot-challenge
cd arduino-iot-challenge
npm run start:dev
```

✅ **Resultado:** Proyecto corriendo en http://localhost:3000

---

#### Tarea 1.2: Estructura de carpetas
⏱️ **Tiempo:** 20 minutos

```bash
mkdir -p src/arduino src/auth src/metrics src/common/utils src/common/interfaces src/config docs
```

**Estructura:**
```
src/
├── arduino/         # Integración Arduino Cloud
├── auth/            # OAuth2
├── metrics/         # Procesamiento de datos
├── common/
│   ├── utils/
│   └── interfaces/
├── config/
└── main.ts
```

---

#### Tarea 1.3: Instalación de dependencias
⏱️ **Tiempo:** 15 minutos

```bash
npm install @nestjs/axios axios @nestjs/config
npm install class-validator class-transformer
npm install @nestjs/swagger swagger-ui-express
```

---

#### Tarea 1.4: Variables de entorno
⏱️ **Tiempo:** 20 minutos

Crear `.env`:
```env
# Arduino Cloud
ARDUINO_CLIENT_ID=
ARDUINO_CLIENT_SECRET=
ARDUINO_THING_ID=
ARDUINO_PROPERTY_ID_TEMP=
ARDUINO_PROPERTY_ID_HUM=

# API
ARDUINO_BASE_URL=https://api2.arduino.cc/iot

# Umbrales
TEMP_MAX_ALLOWED=30
TEMP_MIN_ALLOWED=15
HUM_MAX_ALLOWED=80
HUM_MIN_ALLOWED=30

# App
PORT=3000
```

Crear `.env.example` (sin valores sensibles)

---

#### Tarea 1.5: Análisis Arduino Cloud API
⏱️ **Tiempo:** 60 minutos

Crear `docs/ARDUINO_API.md` con:
- URL Base
- Endpoints OAuth2
- Endpoints Things/Properties
- Ejemplos de respuestas
- Códigos de error

---

#### Tarea 1.6: Obtener credenciales
⏱️ **Tiempo:** 30 minutos

1. Ir a https://cloud.arduino.cc/
2. Crear cuenta
3. API Keys → Create API Key
4. Copiar Client ID y Secret
5. Agregar a `.env`

---

#### Tarea 1.7: Configurar ConfigModule
⏱️ **Tiempo:** 15 minutos

En `src/app.module.ts`:
```typescript
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
  ],
})
```

---

#### Tarea 1.8: Configurar Swagger
⏱️ **Tiempo:** 30 minutos

En `src/main.ts`:
```typescript
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';

const config = new DocumentBuilder()
  .setTitle('Arduino IoT Challenge API')
  .setDescription('API para monitoreo IoT')
  .setVersion('1.0')
  .addTag('arduino')
  .addTag('metrics')
  .build();

const document = SwaggerModule.createDocument(app, config);
SwaggerModule.setup('api/docs', app, document);
```

Acceder a: http://localhost:3000/api/docs

---

### ✅ Checklist Semana 1:
- [ ] NestJS instalado
- [ ] Estructura de carpetas
- [ ] Dependencias instaladas
- [ ] Variables de entorno
- [ ] docs/ARDUINO_API.md
- [ ] Credenciales obtenidas
- [ ] Swagger funcionando
- [ ] Issue #1 cerrado

---

## 📅 Semana 2 - Autenticación OAuth2 y consumo de API

### Descripción:
Implementar autenticación OAuth2 con Arduino Cloud y crear servicios para consumir datos, documentando todo en Swagger.

### Criterios de Aceptación:
- ✅ Módulo auth con OAuth2
- ✅ Token se renueva automáticamente
- ✅ Módulo arduino con 4 métodos
- ✅ Endpoints documentados en Swagger
- ✅ Pruebas exitosas

### 📝 Tareas Detalladas:

#### Tarea 2.1: Crear módulo Auth
⏱️ **Tiempo:** 15 minutos

```bash
nest generate module auth
nest generate service auth
```

---

#### Tarea 2.2: Implementar AuthService
⏱️ **Tiempo:** 45 minutos

En `src/auth/auth.service.ts`:
```typescript
@Injectable()
export class AuthService {
  private accessToken: string | null = null;
  private tokenExpiresAt: number = 0;

  constructor(
    private httpService: HttpService,
    private configService: ConfigService,
  ) {}

  async authenticate(): Promise<string> {
    // 1. Obtener credenciales
    // 2. POST a /oauth/token
    // 3. Almacenar token
    // 4. Calcular expiración
  }

  async getValidToken(): Promise<string> {
    // Verificar y renovar si es necesario
  }
}
```

---

#### Tarea 2.3: Crear módulo Arduino
⏱️ **Tiempo:** 10 minutos

```bash
nest generate module arduino
nest generate service arduino
nest generate controller arduino
```

---

#### Tarea 2.4: Implementar ArduinoService
⏱️ **Tiempo:** 60 minutos

**Métodos a implementar:**
- `getThingDetails(thingId)`
- `getProperties(thingId)`
- `getCurrentValue(thingId, propertyId)`
- `getTimeseries(thingId, propertyId, from, to)`

---

#### Tarea 2.5: Documentar con Swagger
⏱️ **Tiempo:** 45 minutos

En `src/arduino/arduino.controller.ts`:
```typescript
import { ApiTags, ApiOperation, ApiParam, ApiResponse } from '@nestjs/swagger';

@ApiTags('arduino')
@Controller('arduino')
export class ArduinoController {
  
  @Get('thing/:thingId')
  @ApiOperation({ 
    summary: 'Obtener detalles de Thing',
    description: 'Retorna info completa del dispositivo'
  })
  @ApiParam({ name: 'thingId', description: 'ID del Thing' })
  @ApiResponse({ status: 200, description: 'Éxito' })
  @ApiResponse({ status: 404, description: 'No encontrado' })
  async getThingDetails(@Param('thingId') thingId: string) {
    return await this.arduinoService.getThingDetails(thingId);
  }

  // Documentar resto de endpoints...
}
```

---

### ✅ Checklist Semana 2:
- [ ] AuthService funcional
- [ ] Token se renueva
- [ ] ArduinoService completo
- [ ] Swagger documentado
- [ ] Endpoints testeados
- [ ] Issues #2 y #3 cerrados

---

## 📅 Semana 3 - Procesamiento de Datos

### Descripción:
Implementar lógica de negocio para procesar, enriquecer y analizar datos IoT.

### Criterios de Aceptación:
- ✅ Módulo metrics completo
- ✅ 4 endpoints funcionando
- ✅ DTOs con decoradores Swagger
- ✅ Utilidades implementadas

### 📝 Tareas Detalladas:

#### Tarea 3.1: Crear módulo Metrics
⏱️ **Tiempo:** 10 minutos

```bash
nest generate module metrics
nest generate service metrics
nest generate controller metrics
mkdir src/metrics/dto
```

---

#### Tarea 3.2: DTOs con Swagger
⏱️ **Tiempo:** 45 minutos

En `src/metrics/dto/current-reading.dto.ts`:
```typescript
import { ApiProperty } from '@nestjs/swagger';

export class CurrentReadingDto {
  @ApiProperty({ 
    description: 'Temperatura actual',
    example: { value: 23.5, unit: '°C' }
  })
  temperature: object;

  @ApiProperty({ description: 'Humedad actual' })
  humidity: object;

  @ApiProperty({ 
    description: 'Nivel de confort',
    enum: ['CONFORTABLE', 'CALUROSO', 'FRÍO']
  })
  comfort: object;
}
```

---

#### Tarea 3.3: Utilidades
⏱️ **Tiempo:** 60 minutos

Crear:
- `src/common/utils/comfort.utils.ts` → calculateComfort()
- `src/common/utils/date.utils.ts` → getRelativeTime()
- `src/common/utils/math.utils.ts` → calculateAverage(), calculateTrend()

---

#### Tarea 3.4: MetricsController con Swagger
⏱️ **Tiempo:** 60 minutos

```typescript
@ApiTags('metrics')
@Controller('metrics')
export class MetricsController {

  @Get('current')
  @ApiOperation({ summary: 'Lecturas actuales enriquecidas' })
  @ApiOkResponse({ type: CurrentReadingDto })
  async getCurrent(): Promise<CurrentReadingDto> {
    return await this.metricsService.getCurrentMetrics();
  }

  @Get('summary')
  @ApiOperation({ summary: 'Resumen histórico' })
  @ApiQuery({ name: 'from', required: true })
  @ApiQuery({ name: 'to', required: true })
  @ApiQuery({ name: 'interval', enum: ['5m', '1h', '1d'] })
  async getSummary(...) { }

  @Get('alerts')
  @ApiOperation({ summary: 'Sistema de alertas' })
  async getAlerts() { }

  @Get('anomalies')
  @ApiOperation({ summary: 'Detección de anomalías' })
  async getAnomalies() { }
}
```

---

### ✅ Checklist Semana 3:
- [ ] MetricsModule completo
- [ ] 4 endpoints funcionando
- [ ] DTOs documentados
- [ ] Swagger completo
- [ ] Issues #4 y #5 cerrados

---

## 📅 Semana 4 - Frontend React

### Descripción:
Desarrollar interfaz web para visualizar datos.

### Tareas:
1. Crear proyecto React con Vite
2. Instalar dependencias (axios, recharts)
3. Cliente API
4. Componentes (Dashboard, Charts, Alerts)
5. Estilos CSS
6. Deploy
7. Video demo

---

## 📚 Documentación Swagger

### Decoradores principales:

| Decorador | Uso |
|-----------|-----|
| @ApiTags() | Agrupar endpoints |
| @ApiOperation() | Describir operación |
| @ApiParam() | Parámetros de ruta |
| @ApiQuery() | Query params |
| @ApiResponse() | Respuestas |
| @ApiProperty() | Propiedades DTOs |

### Configuración completa:

```typescript
// main.ts
const config = new DocumentBuilder()
  .setTitle('Arduino IoT Challenge API')
  .setDescription('API completa para IoT')
  .setVersion('1.0')
  .addTag('arduino', 'Integración Arduino Cloud')
  .addTag('metrics', 'Análisis de datos')
  .setContact('Angelica', 'https://github.com/angelicacvo', '')
  .build();
```

---

## 📚 Recursos

- [NestJS Docs](https://docs.nestjs.com/)
- [Swagger/OpenAPI](https://swagger.io/docs/)
- [Arduino Cloud API](https://www.arduino.cc/reference/en/iot/api/)
- [Recharts](https://recharts.org/)

---

## ✅ Checklist Final

### Backend
- [ ] NestJS configurado
- [ ] OAuth2 funcionando
- [ ] 4 módulos implementados
- [ ] 8+ endpoints
- [ ] Swagger 100% completo
- [ ] Manejo de errores
- [ ] Código modular

### Frontend
- [ ] React con Vite
- [ ] Dashboard visual
- [ ] Gráficos
- [ ] Auto-refresh
- [ ] Responsive
- [ ] Desplegado

### Documentación
- [ ] README completo
- [ ] docs/ARDUINO_API.md
- [ ] Swagger online
- [ ] Video demo

---

## 🎉 ¡Éxito en tu proyecto!

Sigue esta guía paso a paso y lograrás un proyecto profesional completo. ¡Mucho ánimo! 🚀
