/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/api/app.module.ts":
/*!*******************************!*\
  !*** ./src/api/app.module.ts ***!
  \*******************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.AppModule = void 0;
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const core_1 = __webpack_require__(/*! @nestjs/core */ "@nestjs/core");
const pipeline_module_1 = __webpack_require__(/*! @api/pipeline/pipeline.module */ "./src/api/pipeline/pipeline.module.ts");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            pipeline_module_1.PipelineModule,
            core_1.RouterModule.register([
                {
                    path: 'api',
                    children: [
                        {
                            path: 'pipeline',
                            children: [{ path: 'request', module: pipeline_module_1.PipelineModule }],
                        },
                    ],
                },
            ]),
        ],
    })
], AppModule);


/***/ }),

/***/ "./src/api/pipeline/dto/create-pipeline-request.dto.ts":
/*!*************************************************************!*\
  !*** ./src/api/pipeline/dto/create-pipeline-request.dto.ts ***!
  \*************************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.CreatePipelineRequestDto = void 0;
const class_validator_1 = __webpack_require__(/*! class-validator */ "class-validator");
class CreatePipelineRequestDto {
    content;
    sessionId;
}
exports.CreatePipelineRequestDto = CreatePipelineRequestDto;
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreatePipelineRequestDto.prototype, "content", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreatePipelineRequestDto.prototype, "sessionId", void 0);


/***/ }),

/***/ "./src/api/pipeline/pipeline.controller.ts":
/*!*************************************************!*\
  !*** ./src/api/pipeline/pipeline.controller.ts ***!
  \*************************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var _a;
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.PipelineController = void 0;
const create_pipeline_request_dto_1 = __webpack_require__(/*! @api/pipeline/dto/create-pipeline-request.dto */ "./src/api/pipeline/dto/create-pipeline-request.dto.ts");
const request_session_service_1 = __webpack_require__(Object(function webpackMissingModule() { var e = new Error("Cannot find module '@infrastructure/services/integrations/sessions/request-session.service'"); e.code = 'MODULE_NOT_FOUND'; throw e; }()));
const pipeline_service_1 = __webpack_require__(Object(function webpackMissingModule() { var e = new Error("Cannot find module '@infrastructure/services/integrations/sessions/pipeline.service'"); e.code = 'MODULE_NOT_FOUND'; throw e; }()));
const openai_service_1 = __webpack_require__(/*! @infrastructure/services/integrations/openai.service */ "./src/infrastructure/services/integrations/openai.service.ts");
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
const container_1 = __webpack_require__(/*! @warp-org/container */ "@warp-org/container");
let PipelineController = class PipelineController {
    get integration() {
        return (0, container_1.app)(openai_service_1.OpenaiService);
    }
    async request(body) {
        this.integration.bootstrap();
        return (0, container_1.app)(pipeline_service_1.PipelineService).push(() => {
            return (0, container_1.app)(request_session_service_1.RequestSessionService).isolate(body.sessionId, () => this.integration.request(body.content));
        });
    }
};
exports.PipelineController = PipelineController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [typeof (_a = typeof create_pipeline_request_dto_1.CreatePipelineRequestDto !== "undefined" && create_pipeline_request_dto_1.CreatePipelineRequestDto) === "function" ? _a : Object]),
    __metadata("design:returntype", Promise)
], PipelineController.prototype, "request", null);
exports.PipelineController = PipelineController = __decorate([
    (0, common_1.Controller)()
], PipelineController);


/***/ }),

/***/ "./src/api/pipeline/pipeline.module.ts":
/*!*********************************************!*\
  !*** ./src/api/pipeline/pipeline.module.ts ***!
  \*********************************************/
/***/ (function(__unused_webpack_module, exports, __webpack_require__) {


var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.PipelineModule = void 0;
const pipeline_controller_1 = __webpack_require__(/*! @api/pipeline/pipeline.controller */ "./src/api/pipeline/pipeline.controller.ts");
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
let PipelineModule = class PipelineModule {
};
exports.PipelineModule = PipelineModule;
exports.PipelineModule = PipelineModule = __decorate([
    (0, common_1.Module)({
        controllers: [pipeline_controller_1.PipelineController],
    })
], PipelineModule);


/***/ }),

/***/ "./src/infrastructure/services/http/http.service.ts":
/*!**********************************************************!*\
  !*** ./src/infrastructure/services/http/http.service.ts ***!
  \**********************************************************/
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.HttpService = void 0;
const core_1 = __webpack_require__(/*! @nestjs/core */ "@nestjs/core");
const app_module_1 = __webpack_require__(/*! @api/app.module */ "./src/api/app.module.ts");
const common_1 = __webpack_require__(/*! @nestjs/common */ "@nestjs/common");
class HttpService {
    get port() {
        return process.env.PORT ?? 3000;
    }
    async application() {
        const app = await core_1.NestFactory.create(app_module_1.AppModule);
        app.useGlobalPipes(new common_1.ValidationPipe({
            whitelist: true,
            transform: true,
        }));
        app.enableCors({ origin: true });
        return app;
    }
    async bootstrap() {
        const app = await this.application();
        await app.listen(this.port);
    }
}
exports.HttpService = HttpService;


/***/ }),

/***/ "./src/infrastructure/services/integrations/integration-settings.service.ts":
/*!**********************************************************************************!*\
  !*** ./src/infrastructure/services/integrations/integration-settings.service.ts ***!
  \**********************************************************************************/
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.IntegrationSettingsService = void 0;
const global_1 = __webpack_require__(/*! @llamaindex/core/global */ "@llamaindex/core/global");
const llamaindex_1 = __webpack_require__(/*! llamaindex */ "llamaindex");
class IntegrationSettingsService {
    embed;
    model;
    setSettings(embed, model) {
        this.model = model;
        this.embed = embed;
        global_1.Settings.llm = model;
        llamaindex_1.Settings.llm = model;
        global_1.Settings.embedModel = embed;
        llamaindex_1.Settings.embedModel = embed;
    }
}
exports.IntegrationSettingsService = IntegrationSettingsService;


/***/ }),

/***/ "./src/infrastructure/services/integrations/interpreter/interpreter.service.ts":
/*!*************************************************************************************!*\
  !*** ./src/infrastructure/services/integrations/interpreter/interpreter.service.ts ***!
  \*************************************************************************************/
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.InterpreterService = void 0;
const pipeline_session_service_1 = __webpack_require__(/*! @infrastructure/services/pipeline/pipeline-session.service */ "./src/infrastructure/services/pipeline/pipeline-session.service.ts");
const v3_1 = __webpack_require__(/*! zod/v3 */ "zod/v3");
const container_1 = __webpack_require__(/*! @warp-org/container */ "@warp-org/container");
const llamaindex_1 = __webpack_require__(/*! llamaindex */ "llamaindex");
class InterpreterService {
    create() {
        return (0, llamaindex_1.tool)(this.call, {
            name: 'interpreter',
            description: 'a code interpreter for python',
            parameters: (0, v3_1.object)({
                content: (0, v3_1.string)({
                    description: 'the code for the interpreter',
                }),
            }),
        });
    }
    call(options) {
        const sessionId = (0, container_1.app)(pipeline_session_service_1.PipelineSessionService).current();
        return {
            content: '',
        };
    }
}
exports.InterpreterService = InterpreterService;


/***/ }),

/***/ "./src/infrastructure/services/integrations/openai.service.ts":
/*!********************************************************************!*\
  !*** ./src/infrastructure/services/integrations/openai.service.ts ***!
  \********************************************************************/
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.OpenaiService = void 0;
const integration_settings_service_1 = __webpack_require__(/*! @infrastructure/services/integrations/integration-settings.service */ "./src/infrastructure/services/integrations/integration-settings.service.ts");
const openai_1 = __webpack_require__(/*! @llamaindex/openai */ "@llamaindex/openai");
const workflow_1 = __webpack_require__(/*! @llamaindex/workflow */ "@llamaindex/workflow");
const container_1 = __webpack_require__(/*! @warp-org/container */ "@warp-org/container");
const interpreter_service_1 = __webpack_require__(/*! @infrastructure/services/integrations/interpreter/interpreter.service */ "./src/infrastructure/services/integrations/interpreter/interpreter.service.ts");
class OpenaiService {
    bootstrap() {
        (0, container_1.app)(integration_settings_service_1.IntegrationSettingsService).setSettings(new openai_1.OpenAIEmbedding({
            apiKey: process.env.PIPELINE_OPENAI_API_KEY,
            model: process.env.PIPELINE_OPENAI_API_EMBEDDING,
        }), new openai_1.OpenAI({
            temperature: 0,
            apiKey: process.env.PIPELINE_OPENAI_API_KEY,
            model: process.env.PIPELINE_OPENAI_API_MODEL,
        }));
    }
    get provider() {
        return (0, workflow_1.agent)({
            tools: [(0, container_1.app)(interpreter_service_1.InterpreterService).create()],
            verbose: true,
        });
    }
    async request(content) {
        const response = await this.provider.run(content);
        return response.data.message.content;
    }
}
exports.OpenaiService = OpenaiService;


/***/ }),

/***/ "./src/infrastructure/services/pipeline/pipeline-session.service.ts":
/*!**************************************************************************!*\
  !*** ./src/infrastructure/services/pipeline/pipeline-session.service.ts ***!
  \**************************************************************************/
/***/ ((__unused_webpack_module, exports, __webpack_require__) => {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.PipelineSessionService = void 0;
const node_async_hooks_1 = __webpack_require__(/*! node:async_hooks */ "node:async_hooks");
class PipelineSessionService {
    storage = new node_async_hooks_1.AsyncLocalStorage();
    async isolate(sessionId, fn) {
        this.storage.enterWith({ sessionId });
        return fn();
    }
    current() {
        const store = this.storage.getStore();
        if (!store) {
            return null;
        }
        return store.sessionId;
    }
}
exports.PipelineSessionService = PipelineSessionService;


/***/ }),

/***/ "@llamaindex/core/global":
/*!******************************************!*\
  !*** external "@llamaindex/core/global" ***!
  \******************************************/
/***/ ((module) => {

module.exports = require("@llamaindex/core/global");

/***/ }),

/***/ "@llamaindex/openai":
/*!*************************************!*\
  !*** external "@llamaindex/openai" ***!
  \*************************************/
/***/ ((module) => {

module.exports = require("@llamaindex/openai");

/***/ }),

/***/ "@llamaindex/workflow":
/*!***************************************!*\
  !*** external "@llamaindex/workflow" ***!
  \***************************************/
/***/ ((module) => {

module.exports = require("@llamaindex/workflow");

/***/ }),

/***/ "@nestjs/common":
/*!*********************************!*\
  !*** external "@nestjs/common" ***!
  \*********************************/
/***/ ((module) => {

module.exports = require("@nestjs/common");

/***/ }),

/***/ "@nestjs/core":
/*!*******************************!*\
  !*** external "@nestjs/core" ***!
  \*******************************/
/***/ ((module) => {

module.exports = require("@nestjs/core");

/***/ }),

/***/ "@warp-org/container":
/*!**************************************!*\
  !*** external "@warp-org/container" ***!
  \**************************************/
/***/ ((module) => {

module.exports = require("@warp-org/container");

/***/ }),

/***/ "class-validator":
/*!**********************************!*\
  !*** external "class-validator" ***!
  \**********************************/
/***/ ((module) => {

module.exports = require("class-validator");

/***/ }),

/***/ "llamaindex":
/*!*****************************!*\
  !*** external "llamaindex" ***!
  \*****************************/
/***/ ((module) => {

module.exports = require("llamaindex");

/***/ }),

/***/ "node:async_hooks":
/*!***********************************!*\
  !*** external "node:async_hooks" ***!
  \***********************************/
/***/ ((module) => {

module.exports = require("node:async_hooks");

/***/ }),

/***/ "zod/v3":
/*!*************************!*\
  !*** external "zod/v3" ***!
  \*************************/
/***/ ((module) => {

module.exports = require("zod/v3");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId].call(module.exports, module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
var __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be isolated against other modules in the chunk.
(() => {
var exports = __webpack_exports__;
/*!*********************!*\
  !*** ./src/main.ts ***!
  \*********************/

Object.defineProperty(exports, "__esModule", ({ value: true }));
const http_service_1 = __webpack_require__(/*! @infrastructure/services/http/http.service */ "./src/infrastructure/services/http/http.service.ts");
const container_1 = __webpack_require__(/*! @warp-org/container */ "@warp-org/container");
async function bootstrap() {
    await (0, container_1.app)(http_service_1.HttpService).bootstrap();
}
void bootstrap();

})();

/******/ })()
;