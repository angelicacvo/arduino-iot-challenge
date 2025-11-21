# 🚀 Guía Completa: Proyecto IoT con NestJS y Arduino Cloud

## 📋 Tabla de Contenidos

1. [Épica: Desarrollo de Plataforma IoT con NestJS](#épica-desarrollo-de-plataforma-iot-con-nestjs)
2. [Semana 1: Setup Inicial y Fundamentos de NestJS](#semana-1-setup-inicial-y-fundamentos-de-nestjs)
3. [Semana 2: Integración con Arduino Cloud API (OAuth2)](#semana-2-integración-con-arduino-cloud-api-oauth2)
4. [Semana 3: Arquitectura Modular y DTOs](#semana-3-arquitectura-modular-y-dtos)
5. [Semana 4: Manipulación Avanzada de Datos](#semana-4-manipulación-avanzada-de-datos)
6. [Semana 5: Sistema de Alertas y Monitoreo](#semana-5-sistema-de-alertas-y-monitoreo)
7. [Semana 6: Casos Especiales y Características Avanzadas](#semana-6-casos-especiales-y-características-avanzadas)
8. [Semana 7: Frontend, Testing y Documentación](#semana-7-frontend-testing-y-documentación)

---

## 🎯 Épica: Desarrollo de Plataforma IoT con NestJS

### Descripción
Desarrollar una plataforma backend robusta en NestJS que consuma datos de sensores desde Arduino IoT Cloud mediante OAuth2, procese y enriquezca la información, y la exponga a través de una API REST para ser consumida por un frontend. El proyecto incluirá autenticación automática, manipulación avanzada de datos, sistema de alertas inteligentes y visualización en tiempo real.

### Objetivo General
Aprender NestJS desde cero construyendo un proyecto real de monitoreo IoT que integre conceptos de arquitectura modular, inyección de dependencias, validación de datos, manejo de APIs externas y buenas prácticas de desarrollo.

### Alcance
- **Sí incluye**: Backend NestJS, consumo de Arduino Cloud API, procesamiento de datos, sistema de alertas, frontend básico
- **No incluye**: Programación de dispositivos IoT, configuración de hardware Arduino, machine learning avanzado

---

## 🏗️ Semana 1: Setup Inicial y Fundamentos de NestJS

### Historia de Usuario
**Como** desarrollador backend aprendiendo NestJS  
**Quiero** configurar el entorno de desarrollo e inicializar el proyecto base  
**Para** comenzar con la arquitectura del sistema de monitoreo IoT

### Criterios de Aceptación
- ✅ Proyecto NestJS creado con el CLI oficial
- ✅ Variables de entorno configuradas con ConfigModule
- ✅ TypeScript, ESLint y Prettier funcionando correctamente
- ✅ Servidor corriendo en puerto configurado
- ✅ Documentación inicial en README
- ✅ Git inicializado y primer commit realizado

---

### Task 1.1: Instalación de Herramientas Base

**Descripción**: Instalar Node.js, npm y el CLI de NestJS

**Pasos**:
1. Verificar instalación de Node.js v16 o superior: `node --version`
2. Instalar NestJS CLI globalmente: `npm install -g @nestjs/cli`
3. Verificar la instalación: `nest --version`

**Recursos**:
- Documentación oficial: https://docs.nestjs.com/first-steps

**Resultado esperado**: CLI de Nest instalado y funcionando

---

### Task 1.2: Crear Proyecto Base

**Descripción**: Generar el proyecto inicial con Nest CLI

**Pasos**:
1. Ejecutar: `nest new iot-monitoring-platform`
2. Seleccionar npm como gestor de paquetes
3. Navegar al directorio: `cd iot-monitoring-platform`
4. Ejecutar: `npm run start:dev`
5. Abrir navegador en `http://localhost:3000`

**Estructura generada**:
```
iot-monitoring-platform/
├── src/
│   ├── app.controller.ts
│   ├── app.module.ts
│   ├── app.service.ts
│   └── main.ts
├── package.json
├── tsconfig.json
└── nest-cli.json
```

**Resultado esperado**: Proyecto creado y servidor ejecutándose en puerto 3000

---

### Task 1.3: Configurar Variables de Entorno

**Descripción**: Configurar ConfigModule y crear archivo .env

**Pasos**:
1. Instalar dependencia: `npm install @nestjs/config`
2. Crear archivo `.env` en la raíz
3. Agregar variables:
```env
# Server
PORT=3000
NODE_ENV=development

# Arduino Cloud (completar después con credenciales reales)
ARDUINO_CLIENT_ID=
ARDUINO_CLIENT_SECRET=
ARDUINO_THING_ID=
ARDUINO_TEMP_PROPERTY_ID=
ARDUINO_HUM_PROPERTY_ID=
ARDUINO_API_BASE_URL=https://api2.arduino.cc/iot
ARDUINO_TOKEN_URL=https://api2.arduino.cc/iot/v1/clients/token

# Alert Thresholds
TEMP_MAX_ALLOWED=30
TEMP_MIN_ALLOWED=15
HUM_MAX_ALLOWED=80
HUM_MIN_ALLOWED=30
```
4. Crear `.env.example` copiando sin valores sensibles
5. Verificar que `.env` esté en `.gitignore`
6. Importar `ConfigModule.forRoot({ isGlobal: true })` en `app.module.ts`
7. Modificar `main.ts` para usar ConfigService y leer PORT

**Resultado esperado**: Variables de entorno funcionando

---

### Task 1.4: Configurar ESLint y Prettier

**Descripción**: Configurar herramientas de calidad de código

**Pasos**:
1. Verificar archivos `.eslintrc.js` y `.prettierrc` (vienen por defecto)
2. Personalizar reglas (opcional)
3. Instalar extensiones VSCode: ESLint y Prettier
4. Crear `.vscode/settings.json`:
```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  }
}
```
5. Ejecutar: `npm run lint`
6. Ejecutar: `npm run format`

**Resultado esperado**: Código formateado automáticamente

---

### Task 1.5: Crear README y Documentación Inicial

**Descripción**: Documentar el proyecto

**Pasos**:
1. Editar `README.md` con secciones:
   - Título y descripción
   - Tecnologías utilizadas
   - Prerrequisitos
   - Instalación
   - Ejecución
   - Estructura del proyecto
   - Estado (checklist)
   - Autor
2. Crear carpeta `docs/`:
```bash
mkdir docs
touch docs/ARDUINO_API.md
touch docs/BACKEND_SPECS.md
touch docs/API_ENDPOINTS.md
```

**Resultado esperado**: README completo y estructura de docs creada

---

### Task 1.6: Configurar Git

**Descripción**: Inicializar repositorio Git

**Pasos**:
1. Verificar `.gitignore` incluye: `node_modules/`, `.env`, `dist/`
2. Inicializar (si no está): `git init`
3. Primer commit:
```bash
git add .
git commit -m "chore: initial project setup with NestJS"
```
4. Conectar con GitHub (opcional):
```bash
git remote add origin <tu-repo-url>
git push -u origin main
```

**Resultado esperado**: Repositorio Git configurado

---

### Task 1.7: Crear Endpoint de Health Check

**Descripción**: Endpoint básico de verificación

**Pasos**:
1. Modificar `app.controller.ts`
2. Agregar método GET `/health` que retorne:
```json
{
  "status": "ok",
  "timestamp": "2025-11-21T15:37:25.000Z",
  "service": "IoT Monitoring Platform"
}
```
3. Reiniciar servidor
4. Probar: `curl http://localhost:3000/health`

**Resultado esperado**: Endpoint funcionando

---

## 🔐 Semana 2: Integración con Arduino Cloud API (OAuth2)

### Historia de Usuario
**Como** desarrollador backend  
**Quiero** integrar la autenticación OAuth2 con Arduino Cloud y consumir datos de sensores  
**Para** obtener información en tiempo real de temperatura y humedad

### Criterios de Aceptación
- ✅ Autenticación OAuth2 Client Credentials implementada
- ✅ Token almacenado en caché y renovado automáticamente
- ✅ Servicio de Arduino funcionando con manejo de errores
- ✅ Endpoints para obtener Thing, Properties y valores
- ✅ Endpoint para series temporales
- ✅ Documentación de Arduino API completada

---

### Task 2.1: Análisis de la API de Arduino Cloud

**Descripción**: Estudiar y documentar la API

**Pasos**:
1. Leer PDF `Api_Arduino_cloud.pdf` del repositorio base
2. Crear `docs/ARDUINO_API.md` documentando:
   - URL Base: `https://api2.arduino.cc/iot`
   - Autenticación OAuth2:
     - Endpoint: POST `/v1/clients/token`
     - Grant type: `client_credentials`
     - Parámetros: client_id, client_secret, audience
     - Respuesta: access_token, expires_in
   - Endpoints principales:
     - GET `/v2/things/{thing_id}` - Info del dispositivo
     - GET `/v2/things/{thing_id}/properties` - Listar sensores
     - GET `/v2/things/{thing_id}/properties/{property_id}` - Valor actual
     - GET `/v2/things/{thing_id}/properties/{property_id}/timeseries` - Histórico
   - Headers: `Authorization: Bearer {token}`
   - Query params para timeseries: from, to, interval
   - Campos clave: thing_id, property_id, last_value, updated_at
3. Incluir ejemplos de requests/responses

**Resultado esperado**: Documento completo de análisis

---

### Task 2.2: Crear Módulo Arduino

**Descripción**: Estructura del módulo de integración

**Pasos**:
1. Ejecutar: `nest generate module arduino`
2. Ejecutar: `nest generate service arduino`
3. Ejecutar: `nest generate controller arduino` (opcional)
4. Instalar: `npm install @nestjs/axios axios`
5. En `arduino.module.ts`, importar `HttpModule` y exportar `ArduinoService`

**Estructura**:
```
src/arduino/
├── arduino.module.ts
├── arduino.service.ts
├── arduino.controller.ts
└── interfaces/
    ├── auth.interface.ts
    └── thing.interface.ts
```

**Resultado esperado**: Módulo creado y registrado

---

### Task 2.3: Crear Interfaces de Arduino

**Descripción**: Definir tipos TypeScript

**Pasos**:
1. Crear carpeta: `mkdir src/arduino/interfaces`
2. Crear `auth.interface.ts`:
```typescript
export interface ArduinoTokenResponse {
  access_token: string;
  token_type: string;
  expires_in: number;
}

export interface TokenCache {
  token: string;
  expiresAt: number;
}
```
3. Crear `thing.interface.ts`:
```typescript
export interface ArduinoProperty {
  id: string;
  name: string;
  type: string;
  permission: string;
  last_value: any;
  updated_at: string;
}

export interface ArduinoThing {
  id: string;
  name: string;
  properties: ArduinoProperty[];
}

export interface TimeSeriesData {
  values: number[];
  times: string[];
  property_id: string;
}
```

**Resultado esperado**: Interfaces creadas

---

### Task 2.4: Implementar Autenticación OAuth2

**Descripción**: Sistema de tokens con caché

**Pasos**:
1. En `arduino.service.ts`:
   - Crear propiedad privada: `tokenCache: TokenCache | null = null`
   - Inyectar `HttpService` y `ConfigService`
   - Leer credenciales en constructor desde .env
   - Validar que existan las credenciales
2. Implementar `getAccessToken()`:
   - Verificar caché válido
   - Si válido, retornar desde caché
   - Si no, llamar a `requestNewToken()`
3. Implementar `requestNewToken()` privado:
   - POST a ARDUINO_TOKEN_URL
   - Content-Type: `application/x-www-form-urlencoded`
   - Body: URLSearchParams con grant_type, client_id, client_secret, audience
   - Guardar en caché con buffer de 5 minutos
   - Usar try-catch y Logger
4. Implementar `clearTokenCache()` para testing

**Conceptos clave**:
- Caché en memoria
- Renovación automática
- Manejo de errores
- Logging

**Resultado esperado**: Autenticación funcionando con caché

---

### Task 2.5: Implementar Métodos de Consumo

**Descripción**: Métodos para obtener datos

**Pasos**:
1. Implementar `getThing(thingId: string)`:
   - Obtener token
   - GET `/v2/things/{thingId}`
   - Header Authorization
   - Return datos
2. Implementar `getProperties(thingId: string)`:
   - GET `/v2/things/{thingId}/properties`
3. Implementar `getPropertyValue(thingId, propertyId)`:
   - GET `/v2/things/{thingId}/properties/{propertyId}`
4. Implementar `getTimeSeries(thingId, propertyId, from, to)`:
   - GET timeseries endpoint
   - Query params: from, to
5. En todos: try-catch, Logger, excepciones descriptivas

**Resultado esperado**: Métodos funcionando

---

### Task 2.6: Crear Endpoints de Prueba

**Descripción**: Endpoints temporales para testing

**Pasos**:
1. En `arduino.controller.ts`:
   - GET `/arduino/test-connection` - Verifica token
   - GET `/arduino/thing` - Info del Thing
   - GET `/arduino/properties` - Lista properties
   - GET `/arduino/property/:propertyId` - Valor de sensor
2. Inyectar ConfigService para ARDUINO_THING_ID
3. Probar con curl o Postman

**Resultado esperado**: Endpoints retornando datos reales

---

### Task 2.7: Validación de Credenciales

**Descripción**: Validar configuración

**Pasos**:
1. En constructor de `ArduinoService`:
   - Validar existencia de CLIENT_ID, CLIENT_SECRET, THING_ID
   - Lanzar error descriptivo si faltan
   - Agregar logs informativos
2. Documentar en README cómo obtener credenciales

**Resultado esperado**: Errores claros si faltan credenciales

---

## 🏗️ Semana 3: Arquitectura Modular y DTOs

### Historia de Usuario
**Como** desarrollador backend  
**Quiero** estructurar el proyecto con módulos, DTOs y arquitectura escalable  
**Para** mantener código organizado y facilitar crecimiento

### Criterios de Aceptación
- ✅ Módulo de métricas separado de Arduino
- ✅ DTOs con validación implementados
- ✅ ValidationPipe global configurado
- ✅ Interfaces y enums en carpeta common
- ✅ Inyección de dependencias correcta
- ✅ Separación entre consumo API y lógica de negocio

---

### Task 3.1: Crear Módulo de Métricas

**Descripción**: Módulo para lógica de negocio

**Pasos**:
1. Ejecutar: `nest generate module metrics`
2. Ejecutar: `nest generate service metrics`
3. Ejecutar: `nest generate controller metrics`
4. En `metrics.module.ts`, importar `ArduinoModule`
5. Crear estructura:
```
src/metrics/
├── metrics.module.ts
├── metrics.service.ts
├── metrics.controller.ts
└── dto/
```

**Propósito**: Procesar y enriquecer datos de Arduino

**Resultado esperado**: Módulo creado importando ArduinoModule

---

### Task 3.2: Configurar Validación Global

**Descripción**: class-validator para DTOs

**Pasos**:
1. Instalar: `npm install class-validator class-transformer`
2. En `main.ts`, agregar ValidationPipe global:
   - whitelist: true
   - forbidNonWhitelisted: true
   - transform: true
   - enableImplicitConversion: true

**Resultado esperado**: ValidationPipe funcionando

---

### Task 3.3: Crear DTOs de Query

**Descripción**: Validar parámetros de consulta

**Pasos**:
1. Crear: `mkdir src/metrics/dto`
2. Crear `summary-query.dto.ts`:
   - Campos: from (IsDateString), to (IsDateString), interval (IsOptional, IsIn)
3. Decoradores de class-validator

**Resultado esperado**: DTOs validando query params

---

### Task 3.4: Crear DTOs de Respuesta

**Descripción**: Estructura de respuestas API

**Pasos**:
1. Crear `current-metrics.dto.ts`:
   - MetricValueDto: value, unit, timestamp, relativeTime
   - ComfortDto: level, description
   - CurrentMetricsDto: temperature, humidity, comfort
2. Crear `summary.dto.ts`:
   - PeriodDto, MetricSummaryDto, IntervalDataDto, SummaryResponseDto
3. Crear `alert.dto.ts`:
   - AlertDto, AlertSummaryDto, AlertsResponseDto

**Resultado esperado**: DTOs de respuesta creados

---

### Task 3.5: Crear Carpeta Common

**Descripción**: Código compartido

**Pasos**:
1. Crear estructura:
```
src/common/
├── interfaces/
│   └── sensor-data.interface.ts
├── enums/
│   └── comfort.enum.ts
└── utils/
```
2. En interfaces: SensorReading, TemperatureReading, HumidityReading, TimeSeriesPoint
3. En enums: ComfortLevel, Trend, AlertType, AlertSeverity

**Resultado esperado**: Estructura common creada

---

### Task 3.6: Estructura Base de Servicio Métricas

**Descripción**: Preparar servicio sin lógica completa

**Pasos**:
1. En `metrics.service.ts`:
   - Inyectar ArduinoService y ConfigService
   - Leer IDs desde .env (thingId, tempPropertyId, humPropertyId)
   - Crear métodos placeholder:
     - getCurrentMetrics() → return placeholder
     - getSummary() → return placeholder
     - getAlerts() → return placeholder
   - Agregar Logger

**Resultado esperado**: Estructura base sin lógica

---

### Task 3.7: Crear Controlador de Métricas

**Descripción**: Definir endpoints principales

**Pasos**:
1. En `main.ts`, agregar: `app.setGlobalPrefix('api')`
2. En `metrics.controller.ts`:
   - GET `/api/metrics/current`
   - GET `/api/metrics/summary` con @Query(SummaryQueryDto)
   - GET `/api/metrics/alerts`
3. Conectar con métodos del servicio
4. Por ahora retornan placeholders

**Resultado esperado**: Endpoints creados respondiendo

---

### Task 3.8: Documentar Arquitectura

**Descripción**: Actualizar documentación

**Pasos**:
1. Actualizar README con estructura actual
2. Crear diagrama de módulos:
   - AppModule → ArduinoModule + MetricsModule
3. Documentar flujo:
   - Cliente → Controller → Service → ArduinoService → API
4. Actualizar checklist de progreso

**Resultado esperado**: Documentación actualizada

---

## 📊 Semana 4: Manipulación Avanzada de Datos

### Historia de Usuario
**Como** desarrollador backend  
**Quiero** implementar procesamiento y enriquecimiento de datos  
**Para** proporcionar información útil a usuarios finales

### Criterios de Aceptación
- ✅ Endpoint `/api/metrics/current` con datos enriquecidos
- ✅ Sistema de cálculo de confort
- ✅ Endpoint `/api/metrics/summary` con estadísticas
- ✅ Cálculo de promedios, máx, mín, tendencias
- ✅ Formateo de timestamps
- ✅ Manejo de errores

---

### Task 4.1: Obtener Métricas Actuales

**Descripción**: Valores actuales de sensores

**Pasos**:
1. En `getCurrentMetrics()`:
   - Llamar `arduinoService.getPropertyValue()` para temp
   - Llamar para humedad
   - Usar Promise.all() para paralelas
   - Extraer last_value y updated_at
2. Manejar errores si Arduino no responde
3. Agregar logs

**Resultado esperado**: Método obteniendo valores

---

### Task 4.2: Utilidad Tiempo Relativo

**Descripción**: Convertir timestamps a "hace X"

**Pasos**:
1. Crear `common/utils/date.utils.ts`
2. Función `getRelativeTime(timestamp: string): string`
3. Calcular diferencia y retornar formato humano
4. Opcional: `npm install date-fns`

**Resultado esperado**: Función de tiempo relativo

---

### Task 4.3: Sistema de Confort

**Descripción**: Calcular nivel de confort

**Pasos**:
1. Crear `metrics/utils/comfort.utils.ts`
2. Función `calculateComfort(temp, hum)` → { level, description }
3. Reglas:
   - CONFORTABLE: 18-26°C Y 40-70%
   - CALUROSO: >26°C
   - FRÍO: <18°C
   - HÚMEDO: >70%
   - SECO: <40%
4. Usar enum ComfortLevel

**Resultado esperado**: Función calculando confort

---

### Task 4.4: Completar Endpoint Current

**Descripción**: Ensamblar respuesta completa

**Pasos**:
1. En `getCurrentMetrics()`:
   - Formatear temperatura: value, unit, timestamp, relativeTime
   - Formatear humedad
   - Calcular confort
   - Construir CurrentMetricsDto
2. Probar: GET `/api/metrics/current`

**Resultado esperado**: Endpoint con datos enriquecidos

---

### Task 4.5: Obtener Datos Históricos

**Descripción**: Series temporales

**Pasos**:
1. Crear método privado `getHistoricalData(from, to)`:
   - Llamar getTimeSeries() para temp
   - Llamar para humedad
   - Promise.all()
   - Return ambas series
2. Manejar sin datos
3. Validar from < to

**Resultado esperado**: Método obteniendo históricos

---

### Task 4.6: Utilidades de Estadísticas

**Descripción**: Funciones de cálculo

**Pasos**:
1. Crear `metrics/utils/statistics.utils.ts`
2. Funciones:
   - `calculateAverage(values[])`
   - `calculateMax(values[])`
   - `calculateMin(values[])`
   - `calculateTrend(values[], timestamps[])`:
     - Pendiente = (último - primero) / tiempo
     - SUBIENDO si >0.1
     - BAJANDO si <-0.1
     - ESTABLE si entre -0.1 y 0.1

**Resultado esperado**: Funciones estadísticas

---

### Task 4.7: Agrupar por Intervalos

**Descripción**: Agrupar datos históricos

**Pasos**:
1. Función `groupByInterval(data, interval)` en statistics.utils
2. Soportar: 5m, 15m, 1h, 1d
3. Agrupar valores en períodos
4. Calcular promedio por grupo
5. Retornar IntervalDataDto[]
6. Usar date-fns si necesario

**Resultado esperado**: Agrupación por intervalos

---

### Task 4.8: Endpoint de Resumen

**Descripción**: Estadísticas completas

**Pasos**:
1. En `getSummary(from, to, interval)`:
   - Obtener históricos
   - Calcular estadísticas temp: average, max, min, trend, dataPoints
   - Calcular estadísticas humedad
   - Agrupar por intervalos
   - Construir SummaryResponseDto
2. Manejar sin datos
3. Probar diferentes rangos

**Resultado esperado**: Endpoint con estadísticas

---

### Task 4.9: Manejo de Errores

**Descripción**: Errores robustos

**Pasos**:
1. Importar excepciones NestJS
2. En metrics.service:
   - Validar from < to → BadRequestException
   - Capturar errores Arduino → InternalServerErrorException
3. Try-catch en métodos públicos
4. Mensajes descriptivos

**Resultado esperado**: Errores manejados

---

### Task 4.10: Testing Manual

**Descripción**: Probar endpoints

**Pasos**:
1. Probar `/api/metrics/current`:
   - Datos actuales, formato, tiempo relativo
2. Probar `/api/metrics/summary`:
   - Diferentes fechas, intervalos
   - Verificar cálculos
   - Casos edge
3. Crear colección Postman/Insomnia

**Resultado esperado**: Endpoints probados

---

## 🚨 Semana 5: Sistema de Alertas y Monitoreo

### Historia de Usuario
**Como** usuario del sistema  
**Quiero** recibir alertas cuando sensores detecten valores fuera de rango  
**Para** tomar acciones correctivas

### Criterios de Aceptación
- ✅ Sistema de detección de alertas
- ✅ Clasificación por severidad (CRITICAL, WARNING, INFO)
- ✅ Endpoint `/api/metrics/alerts`
- ✅ Historial en memoria
- ✅ Duración de alertas activas
- ✅ Resumen estadístico

---

### Task 5.1: Crear Servicio de Alertas

**Descripción**: Servicio dedicado

**Pasos**:
1. Ejecutar: `nest generate service metrics/alerts`
2. Mover a `src/metrics/alerts/`
3. Registrar en `metrics.module.ts`

**Estructura**:
```
src/metrics/
├── alerts/
│   └── alerts.service.ts
├── metrics.service.ts
└── metrics.controller.ts
```

**Resultado esperado**: Servicio creado

---

### Task 5.2: Almacenamiento en Memoria

**Descripción**: Caché de alertas

**Pasos**:
1. En `alerts.service.ts`:
   - `activeAlerts: Map<string, AlertDto>`
   - `alertHistory: AlertDto[]`
2. Métodos:
   - `addAlert(alert)`
   - `resolveAlert(alertId)`
   - `getActiveAlerts()`
   - `getAlertHistory()`
3. Instalar: `npm install uuid @types/uuid`

**Resultado esperado**: Sistema de storage

---

### Task 5.3: Lógica de Detección

**Descripción**: Detectar valores fuera de rango

**Pasos**:
1. Método `detectAlerts(temp, hum)`:
   - Leer umbrales desde ConfigService
   - Verificar temp fuera de rango
   - Verificar hum fuera de rango
   - Determinar tipo (TEMPERATURE_HIGH, LOW, etc.)
   - Calcular severidad:
     - CRITICAL: excede >20%
     - WARNING: excede 10-20%
     - INFO: excede <10%
   - Crear AlertDto
   - Verificar si ya existe
   - Agregar o actualizar
2. Ejemplo: si TEMP_MAX=30 y actual=36: (36-30)/30=20% → WARNING

**Resultado esperado**: Detección funcionando

---

### Task 5.4: Resolución Automática

**Descripción**: Resolver cuando valores normalizan

**Pasos**:
1. En `detectAlerts()`:
   - Obtener alertas activas
   - Para cada una, verificar si condición ya no existe
   - Si valor volvió normal:
     - Mover a history
     - Agregar resolvedAt
     - Calcular duración
2. Método `checkAndResolveAlerts(temp, hum)`

**Resultado esperado**: Auto-resolución

---

### Task 5.5: Cálculo de Duración

**Descripción**: Tiempo desde inicio

**Pasos**:
1. En `date.utils.ts`:
   - Función `calculateDuration(startTime, endTime?): string`
   - Si no endTime, usar now
   - Formato: "15 minutos", "2 horas", "1 día"

**Resultado esperado**: Función de duración

---

### Task 5.6: Mensajes Descriptivos

**Descripción**: Mensajes amigables

**Pasos**:
1. Función `generateAlertMessage(type, value, threshold)`
2. Mensajes según tipo:
   - TEMPERATURE_HIGH: "Temperatura por encima..."
   - TEMPERATURE_LOW: "Temperatura por debajo..."
   - Similar para humedad
3. Incluir valores

**Resultado esperado**: Mensajes amigables

---

### Task 5.7: Integración con Métricas

**Descripción**: Detectar automáticamente

**Pasos**:
1. En `metrics.service.ts`, inyectar AlertsService
2. En `getCurrentMetrics()`:
   - Después de obtener valores
   - Llamar `alertsService.detectAlerts(temp, hum)`

**Resultado esperado**: Detección automática

---

### Task 5.8: Endpoint de Alertas

**Descripción**: Consultar alertas

**Pasos**:
1. En `metrics.controller.ts`: GET `/api/metrics/alerts`
2. Método `getAlerts()` en service:
   - Obtener activeAlerts
   - Obtener history
   - Calcular resumen (total, por severidad)
   - Construir AlertsResponseDto
3. Agregar duración con calculateDuration()

**Resultado esperado**: Endpoint funcionando

---

### Task 5.9: Testing de Alertas

**Descripción**: Probar sistema

**Pasos**:
1. Modificar umbrales en .env para forzar alertas
2. Verificar creación cuando valores fuera
3. Verificar severidad
4. Verificar auto-resolución
5. Verificar duración
6. Verificar historial
7. Casos edge (múltiples simultáneas, extremos)

**Resultado esperado**: Sistema probado

---

### Task 5.10: Documentar Alertas

**Descripción**: Documentación completa

**Pasos**:
1. Actualizar `docs/API_ENDPOINTS.md` con /alerts
2. Documentar tipos y severidades
3. Documentar umbrales configurables
4. Ejemplos de respuestas
5. Actualizar README

**Resultado esperado**: Documentación completa

---

## 🎨 Semana 6: Casos Especiales y Características Avanzadas

### Historia de Usuario
**Como** desarrollador avanzado  
**Quiero** implementar un caso especial que agregue valor  
**Para** demostrar capacidades de análisis

### Criterios de Aceptación
- ✅ UN caso especial implementado
- ✅ Endpoint(s) funcionando
- ✅ Documentación del caso
- ✅ Testing
- ✅ Código limpio

---

### Task 6.1: Elegir Caso Especial

**Descripción**: Seleccionar caso

**Opciones**:
1. Anomalía Térmica (promedio móvil)
2. Horas de Máxima Actividad (patrones)
3. Predicción Simple (lineal)
4. Normalización de Datos (limpieza)
5. Modo Ahorro de Energía (estabilidad)
6. Caso Personalizado (crear propio)

**Pasos**:
1. Revisar descripciones en README del repo base
2. Evaluar complejidad e interés
3. Seleccionar UNO
4. Documentar elección en README

**Resultado esperado**: Caso seleccionado

---

### Task 6.2: Diseñar Arquitectura

**Descripción**: Planificar implementación

**Pasos**:
1. Crear `docs/SPECIAL_CASE.md`
2. Documentar:
   - Descripción y objetivo
   - Algoritmo a implementar
   - Estructura de datos
   - Endpoints a crear
   - Ejemplos de respuesta
3. Diseñar archivos necesarios

**Resultado esperado**: Plan detallado

---

### Task 6.3: Implementar Lógica

**Descripción**: Desarrollar algoritmo

**Pasos generales**:
1. Crear servicio/métodos específicos
2. Implementar algoritmo central
3. Funciones auxiliares
4. Casos edge
5. Logs
6. Manejo errores

**Ejemplo Anomalía**: promedio móvil, detección desviación, clasificar severidad  
**Ejemplo Predicción**: obtener últimos N, calcular pendiente, aplicar fórmula, confianza

**Resultado esperado**: Lógica implementada

---

### Task 6.4: Crear DTOs Específicos

**Descripción**: Estructura de respuesta

**Pasos**:
1. Crear DTO en `metrics/dto/`
2. Interfaces request (si aplica)
3. Interfaces response
4. Validaciones
5. Documentar campos

**Resultado esperado**: DTOs creados

---

### Task 6.5: Crear Endpoint(s)

**Descripción**: Exponer via API

**Pasos**:
1. En `metrics.controller.ts`, agregar endpoint(s):
   - `/api/metrics/anomalies`
   - `/api/metrics/peak-hours`
   - `/api/metrics/prediction`
   - `/api/metrics/cleaned`
   - `/api/metrics/energy-mode`
2. Conectar con servicio
3. Validar parámetros
4. Retornar formato definido

**Resultado esperado**: Endpoint funcionando

---

### Task 6.6: Testing Caso Especial

**Descripción**: Probar exhaustivamente

**Pasos**:
1. Probar con datos reales
2. Casos edge: sin datos, extremos, inválidos
3. Verificar precisión
4. Verificar formato
5. Documentar casos prueba

**Resultado esperado**: Caso probado

---

### Task 6.7: Documentación

**Descripción**: Documentar implementación

**Pasos**:
1. Completar `docs/SPECIAL_CASE.md`:
   - Algoritmo explicado
   - Ejemplos de uso
   - Interpretación resultados
   - Limitaciones
2. Actualizar `docs/API_ENDPOINTS.md`
3. Actualizar README
4. Ejemplos requests/responses

**Resultado esperado**: Documentación completa

---

### Task 6.8: Optimización

**Descripción**: Mejorar código

**Pasos**:
1. Revisar duplicación
2. Extraer funciones reutilizables
3. Optimizar consultas Arduino
4. Agregar caché si aplica
5. Mejorar errores
6. Más logs

**Resultado esperado**: Código optimizado

---

## 🖥️ Semana 7: Frontend, Testing y Documentación

### Historia de Usuario
**Como** usuario final  
**Quiero** interfaz web para visualizar sensores  
**Para** monitorear intuitivamente

### Criterios de Aceptación
- ✅ Frontend funcionando
- ✅ Dashboard con métricas actuales
- ✅ Página histórico con gráficos
- ✅ Página alertas
- ✅ Swagger documentando API
- ✅ Tests unitarios básicos
- ✅ README completo
- ✅ Proyecto deployado (opcional)

---

### Task 7.1: Configurar Swagger

**Descripción**: Documentar API con Swagger

**Pasos**:
1. Instalar: `npm install @nestjs/swagger`
2. En `main.ts`:
   - Importar DocumentBuilder, SwaggerModule
   - Configurar: título, descripción, versión
   - Montar en `/api/docs`
3. En controllers:
   - @ApiTags() - Agrupar
   - @ApiOperation() - Describir
   - @ApiResponse() - Respuestas
   - @ApiQuery() - Query params
4. En DTOs:
   - @ApiProperty() - Documentar propiedades

**Resultado esperado**: Swagger en `/api/docs`

---

### Task 7.2: Mejorar Documentación Swagger

**Descripción**: Documentar exhaustivamente

**Pasos**:
1. Para cada endpoint:
   - Descripción clara
   - Todos los parámetros
   - Códigos respuesta (200, 400, 500)
   - Ejemplos
2. Para cada DTO:
   - Documentar propiedades
   - Ejemplos
   - Tipos y validaciones

**Resultado esperado**: Swagger completo

---

### Task 7.3: Configurar CORS

**Descripción**: Permitir comunicación frontend

**Pasos**:
1. En `main.ts`:
```typescript
app.enableCors({
  origin: ['http://localhost:5173', 'http://localhost:3001'],
  credentials: true,
});
```
2. Ajustar según puerto frontend

**Resultado esperado**: CORS configurado

---

### Task 7.4: Elegir Herramienta Frontend

**Descripción**: Decidir con qué crear

**Opciones**:
1. **Lovable.dev** - Rápido con IA
2. **React + Vite** - Control total
3. **Next.js** - Con SSR
4. **Vue.js** - Alternativa

**Pasos**:
1. Evaluar experiencia frontend
2. Considerar tiempo
3. Seleccionar
4. Crear proyecto en carpeta separada o `frontend/`

**Resultado esperado**: Proyecto frontend inicializado

---

### Task 7.5: Dashboard Principal

**Descripción**: Métricas actuales

**Componentes**:
1. Card Temperatura: valor, unidad, tiempo, color confort
2. Card Humedad: similar
3. Card Confort: nivel, descripción, icono
4. Botón refrescar o auto-refresh 30s

**Pasos**:
1. Crear componente Dashboard
2. Fetch a `/api/metrics/current`
3. Mostrar en cards visuales
4. Estilos (Tailwind/MUI/CSS)
5. Loading state
6. Error handling

**Resultado esperado**: Dashboard con datos real-time

---

### Task 7.6: Página Histórico

**Descripción**: Gráficos históricos

**Componentes**:
1. Selector fechas: date pickers inicio/fin, selector intervalo
2. Gráfico temperatura: línea tiempo, promedio/máx/mín
3. Gráfico humedad: similar
4. Cards estadísticas: promedio, máx, mín, tendencia

**Pasos**:
1. Instalar: `npm install recharts` o `npm install chart.js react-chartjs-2`
2. Crear componente History
3. Implementar selección fechas
4. Fetch `/api/metrics/summary`
5. Renderizar gráficos
6. Indicadores tendencia (↑↓→)

**Resultado esperado**: Página con gráficos

---

### Task 7.7: Página Alertas

**Descripción**: Alertas activas e historial

**Componentes**:
1. Resumen: total activas, por severidad con colores
2. Lista activas: cards por alerta, color severidad, info completa
3. Historial: lista resueltas, cuándo se resolvieron
4. Auto-refresh 10s

**Pasos**:
1. Crear componente Alerts
2. Fetch `/api/metrics/alerts`
3. Renderizar activas con colores
4. Historial colapsable
5. Refresh automático

**Resultado esperado**: Página alertas funcional

---

### Task 7.8: Navegación

**Descripción**: Menú entre páginas

**Pasos**:
1. Instalar router: `npm install react-router-dom` (React)
2. Crear Navbar/Sidebar
3. Rutas:
   - `/` - Dashboard
   - `/history` - Histórico
   - `/alerts` - Alertas
   - `/special` - Caso especial (opcional)
4. Estilizar
5. Indicar página activa

**Resultado esperado**: Navegación funcionando

---

### Task 7.9: Tests Unitarios (Backend)

**Descripción**: Tests básicos

**Pasos**:
1. Archivos `.spec.ts` ya existen
2. Para `arduino.service.spec.ts`:
   - Test obtención token
   - Test caché token
   - Test renovación
3. Para `metrics.service.spec.ts`:
   - Test getCurrentMetrics
   - Test cálculo estadísticas
   - Test detección alertas
4. Ejecutar: `npm run test`
5. Objetivo: >60% coverage

**Resultado esperado**: Tests básicos pasando

---

### Task 7.10: Documentación Final

**Descripción**: Completar toda documentación

**Pasos**:
1. **README.md**:
   - Descripción completa
   - Screenshots frontend
   - Instalación (backend + frontend)
   - Variables entorno
   - Cómo obtener credenciales Arduino
   - Endpoints (resumen)
   - Arquitectura (diagrama)
   - Tecnologías
   - Features implementadas
   - Casos especiales
   - Autor y licencia

2. **docs/API_ENDPOINTS.md**:
   - Cada endpoint detallado
   - Ejemplos curl
   - Response examples
   - Códigos error

3. **docs/ARDUINO_API.md**:
   - Análisis completo
   - Autenticación
   - Endpoints usados

4. **docs/ARCHITECTURE.md** (nuevo):
   - Diagrama arquitectura
   - Flujo datos
   - Explicación módulos
   - Patrones diseño

5. **CHANGELOG.md** (nuevo):
   - Cambios por semana
   - Features
   - Bugs arreglados

**Resultado esperado**: Documentación profesional

---

### Task 7.11: Deployment (Opcional)

**Descripción**: Deployar para acceso público

**Opciones**:
1. **Backend**:
   - Heroku (gratis limitado)
   - Railway (gratis limitado)
   - Render (gratis limitado)
   - DigitalOcean ($5/mes)

2. **Frontend**:
   - Vercel (gratis)
   - Netlify (gratis)
   - GitHub Pages (gratis)

**Pasos**:
1. Preparar backend para producción:
   - Variables entorno en plataforma
   - Build: `npm run build`
   - Start: `npm run start:prod`
2. Deploy backend en plataforma elegida
3. Build frontend: `npm run build`
4. Deploy frontend
5. Actualizar CORS con URL producción
6. Probar en producción

**Resultado esperado**: Proyecto accesible públicamente

---

### Task 7.12: Video Demo (Opcional)

**Descripción**: Grabar demostración

**Pasos**:
1. Preparar guion:
   - Introducción del proyecto
   - Mostrar dashboard en vivo
   - Navegar a histórico
   - Mostrar alertas
   - Caso especial
   - Swagger API docs
2. Grabar con Loom, OBS o similar (5-10 min)
3. Subir a YouTube
4. Agregar link en README

**Resultado esperado**: Video demo profesional

---

## ✅ Checklist Final de Entrega

### Backend
- [ ] Proyecto NestJS funcionando
- [ ] Integración OAuth2 con Arduino Cloud
- [ ] Módulo Arduino con todos los servicios
- [ ] Módulo Métricas con lógica de negocio
- [ ] Sistema de alertas funcionando
- [ ] Caso especial implementado
- [ ] DTOs con validación
- [ ] Manejo robusto de errores
- [ ] Swagger completamente documentado
- [ ] Tests unitarios básicos
- [ ] Variables de entorno configuradas
- [ ] README con instrucciones claras

### Frontend
- [ ] Dashboard con métricas actuales
- [ ] Página histórico con gráficos
- [ ] Página alertas
- [ ] Navegación funcionando
- [ ] Diseño responsivo
- [ ] Loading y error states
- [ ] Auto-refresh implementado

### Documentación
- [ ] README principal completo
- [ ] docs/ARDUINO_API.md
- [ ] docs/API_ENDPOINTS.md
- [ ] docs/ARCHITECTURE.md
- [ ] docs/SPECIAL_CASE.md
- [ ] CHANGELOG.md
- [ ] Screenshots en README
- [ ] Swagger documentado

### Opcionales (Bonus)
- [ ] Proyecto deployado
- [ ] Video demo
- [ ] Tests E2E
- [ ] Docker/Docker Compose
- [ ] CI/CD configurado
- [ ] Colección Postman/Insomnia

---

## 📚 Recursos Adicionales

### Documentación Oficial
- [NestJS Documentation](https://docs.nestjs.com/)
- [Arduino IoT Cloud API](https://www.arduino.cc/reference/en/iot/api/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [React Documentation](https://react.dev/)

### Tutoriales
- [NestJS Crash Course](https://www.youtube.com/results?search_query=nestjs+crash+course)
- [OAuth 2.0 Simplified](https://oauth.net/2/)
- [Chart.js Tutorials](https://www.chartjs.org/docs/latest/)

### Herramientas
- [Postman](https://www.postman.com/) - Testing APIs
- [Insomnia](https://insomnia.rest/) - Alternativa a Postman
- [Lovable](https://lovable.dev/) - Frontend con IA
- [Figma](https://www.figma.com/) - Diseño UI (opcional)

---

**¡Éxitos con tu proyecto de aprendizaje de NestJS! 🚀**