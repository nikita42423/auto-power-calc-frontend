/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/*
 * ---------------------------------------------------------------
 * ## THIS FILE WAS GENERATED VIA SWAGGER-TYPESCRIPT-API        ##
 * ##                                                           ##
 * ## AUTHOR: acacode                                           ##
 * ## SOURCE: https://github.com/acacode/swagger-typescript-api ##
 * ---------------------------------------------------------------
 */

/** Body_create_device_api_devices_post */
export interface BodyCreateDeviceApiDevicesPost {
  /**
   * Name
   * Название услуги
   */
  name: string;
  /**
   * Image
   * Изображение устройства
   */
  image: File | Blob;
  /**
   * Video
   * Видео устройства
   */
  video: File | Blob;
}

/** Body_like_device_api_devices__id_device__likes_post */
export interface BodyLikeDeviceApiDevicesIdDeviceLikesPost {
  /**
   * Like
   * 1 — поставить лайк, 0 — снять
   */
  like: number;
}

/** Body_login_api_login_post */
export interface BodyLoginApiLoginPost {
  /**
   * Username
   * Имя пользователя
   */
  username: string;
  /**
   * Password
   * Пароль
   */
  password: string;
}

/** Body_post_add_add_post */
export interface BodyPostAddAddPost {
  /** Name */
  name: string;
}

/** Body_post_publish_publish_post */
export interface BodyPostPublishPublishPost {
  /** Power */
  power: number | string;
  /** Resistance */
  resistance: number | string;
  /** Description */
  description: string;
}

/** Body_publish_device_api_devices__id_device__put */
export interface BodyPublishDeviceApiDevicesIdDevicePut {
  /**
   * Power
   * Мощность, Вт
   */
  power: number;
  /**
   * Resistance
   * Сопротивление, Ом
   */
  resistance: number;
  /**
   * Description
   * Описание услуги
   */
  description: string;
}

/** Body_register_api_register_post */
export interface BodyRegisterApiRegisterPost {
  /**
   * Username
   * Уникальное имя пользователя
   */
  username: string;
  /**
   * Password
   * Пароль (хранится в виде bcrypt-хеша)
   */
  password: string;
}

/** HTTPValidationError */
export interface HTTPValidationError {
  /** Detail */
  detail?: ValidationError[];
}

/** ValidationError */
export interface ValidationError {
  /** Location */
  loc: (string | number)[];
  /** Message */
  msg: string;
  /** Error Type */
  type: string;
  /** Input */
  input?: any;
  /** Context */
  ctx?: object;
}

import type {
  AxiosInstance,
  AxiosRequestConfig,
  AxiosResponse,
  HeadersDefaults,
  ResponseType,
} from "axios";
import axios from "axios";

export type QueryParamsType = Record<string | number, any>;

export interface FullRequestParams
  extends Omit<AxiosRequestConfig, "data" | "params" | "url" | "responseType"> {
  /** set parameter to `true` for call `securityWorker` for this request */
  secure?: boolean;
  /** request path */
  path: string;
  /** content type of request body */
  type?: ContentType;
  /** query params */
  query?: QueryParamsType;
  /** format of response (i.e. response.json() -> format: "json") */
  format?: ResponseType;
  /** request body */
  body?: unknown;
}

export type RequestParams = Omit<
  FullRequestParams,
  "body" | "method" | "query" | "path"
>;

export interface ApiConfig<SecurityDataType = unknown>
  extends Omit<AxiosRequestConfig, "data" | "cancelToken"> {
  securityWorker?: (
    securityData: SecurityDataType | null,
  ) => Promise<AxiosRequestConfig | void> | AxiosRequestConfig | void;
  secure?: boolean;
  format?: ResponseType;
}

export enum ContentType {
  Json = "application/json",
  JsonApi = "application/vnd.api+json",
  FormData = "multipart/form-data",
  UrlEncoded = "application/x-www-form-urlencoded",
  Text = "text/plain",
}

export class HttpClient<SecurityDataType = unknown> {
  public instance: AxiosInstance;
  private securityData: SecurityDataType | null = null;
  private securityWorker?: ApiConfig<SecurityDataType>["securityWorker"];
  private secure?: boolean;
  private format?: ResponseType;

  constructor({
    securityWorker,
    secure,
    format,
    ...axiosConfig
  }: ApiConfig<SecurityDataType> = {}) {
    this.instance = axios.create({
      ...axiosConfig,
      baseURL: axiosConfig.baseURL || "http://127.0.0.1:8000",
    });
    this.secure = secure;
    this.format = format;
    this.securityWorker = securityWorker;
  }

  public setSecurityData = (data: SecurityDataType | null) => {
    this.securityData = data;
  };

  protected mergeRequestParams(
    params1: AxiosRequestConfig,
    params2?: AxiosRequestConfig,
  ): AxiosRequestConfig {
    const method = params1.method || (params2 && params2.method);

    return {
      ...this.instance.defaults,
      ...params1,
      ...(params2 || {}),
      headers: {
        ...((method &&
          this.instance.defaults.headers[
            method.toLowerCase() as keyof HeadersDefaults
          ]) ||
          {}),
        ...(params1.headers || {}),
        ...((params2 && params2.headers) || {}),
      },
    };
  }

  protected stringifyFormItem(formItem: unknown) {
    if (typeof formItem === "object" && formItem !== null) {
      return JSON.stringify(formItem);
    } else {
      return `${formItem}`;
    }
  }

  protected createFormData(input: Record<string, unknown>): FormData {
    if (input instanceof FormData) {
      return input;
    }
    return Object.keys(input || {}).reduce((formData, key) => {
      const property = input[key];
      const propertyContent: any[] =
        property instanceof Array ? property : [property];

      for (const formItem of propertyContent) {
        const isFileType = formItem instanceof Blob || formItem instanceof File;
        formData.append(
          key,
          isFileType ? formItem : this.stringifyFormItem(formItem),
        );
      }

      return formData;
    }, new FormData());
  }

  public request = async <T = any, _E = any>({
    secure,
    path,
    type,
    query,
    format,
    body,
    ...params
  }: FullRequestParams): Promise<AxiosResponse<T>> => {
    const secureParams =
      ((typeof secure === "boolean" ? secure : this.secure) &&
        this.securityWorker &&
        (await this.securityWorker(this.securityData))) ||
      {};
    const requestParams = this.mergeRequestParams(params, secureParams);
    const responseFormat = format || this.format || undefined;

    if (
      type === ContentType.FormData &&
      body &&
      body !== null &&
      typeof body === "object"
    ) {
      body = this.createFormData(body as Record<string, unknown>);
    }

    if (
      type === ContentType.Text &&
      body &&
      body !== null &&
      typeof body !== "string"
    ) {
      body = JSON.stringify(body);
    }

    return this.instance.request({
      ...requestParams,
      headers: {
        ...(requestParams.headers || {}),
        ...(type ? { "Content-Type": type } : {}),
      },
      params: query,
      responseType: responseFormat,
      data: body,
      url: path,
    });
  };
}

/**
 * @title Калькулятор тока для автомобильных устройств
 * @version 1.0.0
 * @baseUrl http://127.0.0.1:8000
 *
 * Веб-сервис расчета тока для автомобильных устройств.
 *
 * **Без авторизации** доступно только чтение: список услуг (с фильтром) и лента публикаций, а также регистрация и вход.
 *
 * **С авторизацией** (cookie-сессия в Redis, кнопка Authorize или заголовок Cookie) — методы создателя: создание услуги с картинкой/видео, получение полей черновика, публикация, удаление, лайк, выход.
 *
 * Сессия хранится в Redis (`session:{sid}` → id пользователя, TTL 1 час), в браузер ставится HttpOnly-cookie `session_id`.
 */
export class Api<
  SecurityDataType extends unknown,
> extends HttpClient<SecurityDataType> {
  feed = {
    /**
     * No description
     *
     * @name GetFeedFeedIdDeviceGet
     * @summary Get Feed
     * @request GET:/feed/{id_device}
     */
    getFeedFeedIdDeviceGet: (
      idDevice: number | null,
      query?: {
        /** Next */
        next?: string | null;
      },
      params: RequestParams = {},
    ) =>
      this.request<any, HTTPValidationError>({
        path: `/feed/${idDevice}`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @name GetFeedFeedGet
     * @summary Get Feed
     * @request GET:/feed
     */
    getFeedFeedGet: (
      query?: {
        /** Id Device */
        id_device?: number | null;
        /** Next */
        next?: string | null;
      },
      params: RequestParams = {},
    ) =>
      this.request<any, HTTPValidationError>({
        path: `/feed`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),
  };
  add = {
    /**
     * No description
     *
     * @name GetAddAddGet
     * @summary Get Add
     * @request GET:/add
     */
    getAddAddGet: (params: RequestParams = {}) =>
      this.request<any, any>({
        path: `/add`,
        method: "GET",
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @name PostAddAddPost
     * @summary Post Add
     * @request POST:/add
     */
    postAddAddPost: (data: BodyPostAddAddPost, params: RequestParams = {}) =>
      this.request<any, HTTPValidationError>({
        path: `/add`,
        method: "POST",
        body: data,
        type: ContentType.UrlEncoded,
        format: "json",
        ...params,
      }),
  };
  grid = {
    /**
     * No description
     *
     * @name GetDevicesGridGet
     * @summary Get Devices
     * @request GET:/grid
     */
    getDevicesGridGet: (
      query?: {
        /** Power Min */
        power_min?: number | null;
        /** Power Max */
        power_max?: number | null;
      },
      params: RequestParams = {},
    ) =>
      this.request<any, HTTPValidationError>({
        path: `/grid`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),
  };
  publish = {
    /**
     * No description
     *
     * @name PostPublishPublishPost
     * @summary Post Publish
     * @request POST:/publish
     */
    postPublishPublishPost: (
      data: BodyPostPublishPublishPost,
      params: RequestParams = {},
    ) =>
      this.request<any, HTTPValidationError>({
        path: `/publish`,
        method: "POST",
        body: data,
        type: ContentType.UrlEncoded,
        format: "json",
        ...params,
      }),
  };
  device = {
    /**
     * No description
     *
     * @name DeleteDeviceDeviceIdDeviceDeletePost
     * @summary Delete Device
     * @request POST:/device/{id_device}/delete
     */
    deleteDeviceDeviceIdDeviceDeletePost: (
      idDevice: number,
      params: RequestParams = {},
    ) =>
      this.request<any, HTTPValidationError>({
        path: `/device/${idDevice}/delete`,
        method: "POST",
        format: "json",
        ...params,
      }),
  };
  api = {
    /**
     * @description Публичный метод: возвращает все опубликованные устройства с фильтрацией по мощности (power_min/power_max). Доступно без авторизации. Если пользователь аутентифицирован, в ответ входит is_creator; для гостя is_creator=0.
     *
     * @tags Услуги
     * @name GetDevicesApiDevicesGet
     * @summary Список опубликованных услуг (с фильтром)
     * @request GET:/api/devices
     */
    getDevicesApiDevicesGet: (
      query?: {
        /**
         * Power Min
         * Минимальная мощность, Вт
         */
        power_min?: number | null;
        /**
         * Power Max
         * Максимальная мощность, Вт
         */
        power_max?: number | null;
      },
      params: RequestParams = {},
    ) =>
      this.request<any, HTTPValidationError>({
        path: `/api/devices`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),

    /**
     * @description Метод создателя: создаёт устройство со статусом «черновик», загружает image и video в MinIO. Пользователь (id_user) автоматически берётся из cookie-сессии. У одного пользователя может быть только один черновик (иначе 409). Требуется авторизация; для гостя — 401.
     *
     * @tags Услуги
     * @name CreateDeviceApiDevicesPost
     * @summary Добавить услугу (создание черновика с картинкой и видео)
     * @request POST:/api/devices
     * @secure
     */
    createDeviceApiDevicesPost: (
      data: BodyCreateDeviceApiDevicesPost,
      params: RequestParams = {},
    ) =>
      this.request<any, void | HTTPValidationError>({
        path: `/api/devices`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.FormData,
        format: "json",
        ...params,
      }),

    /**
     * @description Публичный метод ленты: без id — первое опубликованное устройство; с id_device — это устройство; с next=true — следующее опубликованное (по кругу). В ответ входят like_count и is_liked. Доступно без авторизации.
     *
     * @tags Услуги
     * @name GetFeedApiDevicesFeedGet
     * @summary Лента: устройство по id / следующее / первое
     * @request GET:/api/devices/feed
     */
    getFeedApiDevicesFeedGet: (
      query?: {
        /**
         * Id Device
         * Id устройства ленты
         */
        id_device?: number | null;
        /**
         * Next
         * Взять следующее устройство ленты
         * @default false
         */
        next?: boolean;
      },
      params: RequestParams = {},
    ) =>
      this.request<any, void | HTTPValidationError>({
        path: `/api/devices/feed`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),

    /**
     * @description Метод создателя: возвращает черновик (status=черновик) текущего аутентифицированного пользователя или null. Требуется cookie-авторизация; для гостя — 401.
     *
     * @tags Услуги
     * @name GetDraftApiDevicesDraftGet
     * @summary Поля черновика текущего пользователя
     * @request GET:/api/devices/draft
     * @secure
     */
    getDraftApiDevicesDraftGet: (params: RequestParams = {}) =>
      this.request<any, void | HTTPValidationError>({
        path: `/api/devices/draft`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Метод создателя: заполняет power/resistance/description и переводит устройство из «черновик» в «опубликован». Гость — 401; чужое устройство — 403; уже опубликовано/удалено — 409.
     *
     * @tags Услуги
     * @name PublishDeviceApiDevicesIdDevicePut
     * @summary Опубликовать услугу
     * @request PUT:/api/devices/{id_device}
     * @secure
     */
    publishDeviceApiDevicesIdDevicePut: (
      idDevice: number,
      data: BodyPublishDeviceApiDevicesIdDevicePut,
      params: RequestParams = {},
    ) =>
      this.request<any, void | HTTPValidationError>({
        path: `/api/devices/${idDevice}`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.UrlEncoded,
        format: "json",
        ...params,
      }),

    /**
     * @description Метод создателя: переводит устройство в статус «удален». Гость — 401; чужое устройство — 403; отсутствует/удалено — 404.
     *
     * @tags Услуги
     * @name DeleteDeviceApiDevicesIdDeviceDelete
     * @summary Удалить услугу (мягкое удаление)
     * @request DELETE:/api/devices/{id_device}
     * @secure
     */
    deleteDeviceApiDevicesIdDeviceDelete: (
      idDevice: number,
      params: RequestParams = {},
    ) =>
      this.request<any, void | HTTPValidationError>({
        path: `/api/devices/${idDevice}`,
        method: "DELETE",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Метод аутентифицированного пользователя: like=1 — поставить лайк, like=0 — снять. Возвращает актуальные like_count и is_liked. Требуется авторизация; для гостя — 401.
     *
     * @tags Услуги
     * @name LikeDeviceApiDevicesIdDeviceLikesPost
     * @summary Поставить/снять лайк
     * @request POST:/api/devices/{id_device}/likes
     * @secure
     */
    likeDeviceApiDevicesIdDeviceLikesPost: (
      idDevice: number,
      data: BodyLikeDeviceApiDevicesIdDeviceLikesPost,
      params: RequestParams = {},
    ) =>
      this.request<any, void | HTTPValidationError>({
        path: `/api/devices/${idDevice}/likes`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.UrlEncoded,
        format: "json",
        ...params,
      }),

    /**
     * @description Создаёт нового пользователя с хешированным (bcrypt) паролем. Доступно без авторизации. При повторном username возвращается 409.
     *
     * @tags Аутентификация
     * @name RegisterApiRegisterPost
     * @summary Регистрация пользователя
     * @request POST:/api/register
     */
    registerApiRegisterPost: (
      data: BodyRegisterApiRegisterPost,
      params: RequestParams = {},
    ) =>
      this.request<any, void | HTTPValidationError>({
        path: `/api/register`,
        method: "POST",
        body: data,
        type: ContentType.UrlEncoded,
        format: "json",
        ...params,
      }),

    /**
     * @description Проверяет username и пароль, создаёт сессию в Redis (ключ session:{sid} хранит id пользователя, TTL — параметр SESSION_TTL) и устанавливает HttpOnly-cookie session_id. Cookie используется для авторизации остальных методов (кнопка Authorize в Swagger или заголовок Cookie в Insomnia/Postman).
     *
     * @tags Аутентификация
     * @name LoginApiLoginPost
     * @summary Аутентификация (вход)
     * @request POST:/api/login
     */
    loginApiLoginPost: (
      data: BodyLoginApiLoginPost,
      params: RequestParams = {},
    ) =>
      this.request<any, void | HTTPValidationError>({
        path: `/api/login`,
        method: "POST",
        body: data,
        type: ContentType.UrlEncoded,
        format: "json",
        ...params,
      }),

    /**
     * @description Удаляет сессию пользователя из Redis и сбрасывает cookie session_id. Без cookie — no-op, всё равно 200 без тела.
     *
     * @tags Аутентификация
     * @name LogoutApiLogoutPost
     * @summary Выход (завершение сессии)
     * @request POST:/api/logout
     */
    logoutApiLogoutPost: (params: RequestParams = {}) =>
      this.request<void, HTTPValidationError>({
        path: `/api/logout`,
        method: "POST",
        ...params,
      }),
  };
}
