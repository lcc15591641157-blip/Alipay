;my.defineComponent || (my.defineComponent = Component);(my["webpackJsonp"] = my["webpackJsonp"] || []).push([["pages/diy/components/diy/carousel"],{

/***/ 1937:
/*!*************************************************************************************************!*\
  !*** C:/Users/Administrator/Desktop/代码/支付宝/shopxo-uniapp/pages/diy/components/diy/carousel.vue ***!
  \*************************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _carousel_vue_vue_type_template_id_223897f0_scoped_true___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./carousel.vue?vue&type=template&id=223897f0&scoped=true& */ 1938);
/* harmony import */ var _carousel_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./carousel.vue?vue&type=script&lang=js& */ 1940);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _carousel_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _carousel_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__[key]; }) }(__WEBPACK_IMPORT_KEY__));
/* harmony import */ var _carousel_vue_vue_type_style_index_0_id_223897f0_scoped_true_lang_scss___WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./carousel.vue?vue&type=style&index=0&id=223897f0&scoped=true&lang=scss& */ 1942);
/* harmony import */ var _D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/runtime/componentNormalizer.js */ 52);

var renderjs





/* normalize component */

var component = Object(_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__["default"])(
  _carousel_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__["default"],
  _carousel_vue_vue_type_template_id_223897f0_scoped_true___WEBPACK_IMPORTED_MODULE_0__["render"],
  _carousel_vue_vue_type_template_id_223897f0_scoped_true___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"],
  false,
  null,
  "223897f0",
  null,
  false,
  _carousel_vue_vue_type_template_id_223897f0_scoped_true___WEBPACK_IMPORTED_MODULE_0__["components"],
  renderjs
)

component.options.__file = "pages/diy/components/diy/carousel.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ 1938:
/*!********************************************************************************************************************************************!*\
  !*** C:/Users/Administrator/Desktop/代码/支付宝/shopxo-uniapp/pages/diy/components/diy/carousel.vue?vue&type=template&id=223897f0&scoped=true& ***!
  \********************************************************************************************************************************************/
/*! exports provided: render, staticRenderFns, recyclableRender, components */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_carousel_vue_vue_type_template_id_223897f0_scoped_true___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--17-0!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/template.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./carousel.vue?vue&type=template&id=223897f0&scoped=true& */ 1939);
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_carousel_vue_vue_type_template_id_223897f0_scoped_true___WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_carousel_vue_vue_type_template_id_223897f0_scoped_true___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "recyclableRender", function() { return _D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_carousel_vue_vue_type_template_id_223897f0_scoped_true___WEBPACK_IMPORTED_MODULE_0__["recyclableRender"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "components", function() { return _D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_carousel_vue_vue_type_template_id_223897f0_scoped_true___WEBPACK_IMPORTED_MODULE_0__["components"]; });



/***/ }),

/***/ 1939:
/*!********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--17-0!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/template.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!C:/Users/Administrator/Desktop/代码/支付宝/shopxo-uniapp/pages/diy/components/diy/carousel.vue?vue&type=template&id=223897f0&scoped=true& ***!
  \********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: render, staticRenderFns, recyclableRender, components */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "render", function() { return render; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return staticRenderFns; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "recyclableRender", function() { return recyclableRender; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "components", function() { return components; });
var components
try {
  components = {
    iconfont: function () {
      return __webpack_require__.e(/*! import() | components/iconfont/iconfont */ "components/iconfont/iconfont").then(__webpack_require__.bind(null, /*! @/components/iconfont/iconfont.vue */ 1435))
    },
  }
} catch (e) {
  if (
    e.message.indexOf("Cannot find module") !== -1 &&
    e.message.indexOf(".vue") !== -1
  ) {
    console.error(e.message)
    console.error("1. 排查组件名称拼写是否正确")
    console.error(
      "2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"
    )
    console.error(
      "3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件"
    )
  } else {
    throw e
  }
}
var render = function () {
  var _vm = this
  var _h = _vm.$createElement
  var _c = _vm._self._c || _h
  var m0 = _vm.isEmpty(_vm.swiper_bg_img_style)
  var l0 =
    _vm.form.carousel_type == "card"
      ? _vm.__map(_vm.new_list, function (item, index) {
          var $orig = _vm.__get_orig(item)
          var m1 =
            _vm.new_style.video_is_show == "1" &&
            item.carousel_video.length > 0 &&
            !(_vm.new_style.video_type == "img")
              ? _vm.isEmpty(_vm.new_style.video_icon_class)
              : null
          var m2 =
            _vm.new_style.video_is_show == "1" && item.carousel_video.length > 0
              ? _vm.isEmpty(item.video_title)
              : null
          return {
            $orig: $orig,
            m1: m1,
            m2: m2,
          }
        })
      : null
  var l1 = !(_vm.form.carousel_type == "card")
    ? _vm.__map(_vm.new_list, function (item, index) {
        var $orig = _vm.__get_orig(item)
        var g0 = ["oneDragOne", "twoDragOne"].includes(_vm.form.carousel_type)
        var m3 =
          _vm.new_style.video_is_show == "1" &&
          item.carousel_video.length > 0 &&
          !(_vm.new_style.video_type == "img")
            ? _vm.isEmpty(_vm.new_style.video_icon_class)
            : null
        var m4 =
          _vm.new_style.video_is_show == "1" && item.carousel_video.length > 0
            ? _vm.isEmpty(item.video_title)
            : null
        return {
          $orig: $orig,
          g0: g0,
          m3: m3,
          m4: m4,
        }
      })
    : null
  var g1 =
    _vm.new_style.is_show == "1"
      ? ["left", "right"].includes(_vm.new_style.indicator_new_location)
      : null
  _vm.$mp.data = Object.assign(
    {},
    {
      $root: {
        m0: m0,
        l0: l0,
        l1: l1,
        g1: g1,
      },
    }
  )
}
var recyclableRender = false
var staticRenderFns = []
render._withStripped = true



/***/ }),

/***/ 1940:
/*!**************************************************************************************************************************!*\
  !*** C:/Users/Administrator/Desktop/代码/支付宝/shopxo-uniapp/pages/diy/components/diy/carousel.vue?vue&type=script&lang=js& ***!
  \**************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _D_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_carousel_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!./node_modules/babel-loader/lib!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--13-1!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/script.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./carousel.vue?vue&type=script&lang=js& */ 1941);
/* harmony import */ var _D_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_carousel_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_D_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_carousel_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _D_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_carousel_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _D_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_carousel_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));
 /* harmony default export */ __webpack_exports__["default"] = (_D_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_carousel_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0___default.a); 

/***/ }),

/***/ 1941:
/*!*********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--13-1!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/script.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!C:/Users/Administrator/Desktop/代码/支付宝/shopxo-uniapp/pages/diy/components/diy/carousel.vue?vue&type=script&lang=js& ***!
  \*********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
/* WEBPACK VAR INJECTION */(function(uni) {

var _interopRequireDefault = __webpack_require__(/*! @babel/runtime/helpers/interopRequireDefault */ 3);
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _toConsumableArray2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/toConsumableArray */ 16));
var _common = __webpack_require__(/*! @/common/js/common/common.js */ 1575);
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//

var app = getApp();
var imageEmpty = function imageEmpty() {
  __webpack_require__.e(/*! require.ensure | pages/diy/components/diy/modules/image-empty */ "pages/diy/components/diy/modules/image-empty").then((function () {
    return resolve(__webpack_require__(/*! @/pages/diy/components/diy/modules/image-empty.vue */ 2222));
  }).bind(null, __webpack_require__)).catch(__webpack_require__.oe);
};
var system = app.globalData.get_system_info(null, null, true);
var sys_width = app.globalData.window_width_handle(system.windowWidth);
var _default2 = {
  components: {
    imageEmpty: imageEmpty
  },
  props: {
    propValue: {
      type: Object,
      default: function _default() {
        return {};
      }
    },
    propIsCommon: {
      type: Boolean,
      default: true
    },
    propKey: {
      type: [String, Number],
      default: ''
    },
    // 组件渲染的下标
    propIndex: {
      type: Number,
      default: 1000000
    },
    propOuterContainerPadding: {
      type: Number,
      default: 0
    }
  },
  data: function data() {
    return {
      form: {},
      new_style: {},
      // 通用样式显示
      style_container: '',
      style_img_container: '',
      // 图片的设置
      img_style: '',
      outer_img_style: '',
      // 指示器的样式
      indicator_style: '',
      seat_list: [],
      new_list: [],
      // 指示器选中的位置
      actived_index: 0,
      interval_types: '',
      img_fit: '',
      dot_style: '',
      video_style: '',
      video_img_style: '',
      video_icon_size: '',
      popup_width: '0rpx',
      popup_height: '0rpx',
      // 样式二的处理
      animation: '',
      animationData: 0,
      previousMargin: '0rpx',
      nextMargin: '0rpx',
      slides_per_group: 1,
      // hackReset: true,
      // 轮播图的高度
      swiper_height: 50,
      // 轮播时的背景样式
      swiper_bg_style: '',
      swiper_bg_img_style: '',
      swiper_bg_img_style_null: "background-image: url('')"
    };
  },
  watch: {
    propKey: function propKey(val) {
      // 初始化
      this.init();
    }
  },
  created: function created() {
    this.init();
  },
  methods: {
    isEmpty: _common.isEmpty,
    init: function init() {
      var new_form = this.propValue.content;
      var new_style = this.propValue.style;
      // 获取当前手机的宽度
      var _uni$getSystemInfoSyn = uni.getSystemInfoSync(),
        windowWidth = _uni$getSystemInfoSyn.windowWidth;
      // 将80%的宽度分成16份
      var block = windowWidth * 0.8 / 16;
      var common_style = new_style.common_style,
        actived_color = new_style.actived_color;
      // scaleToFill 对应 fill aspectFit 对应 contain  aspectFill 对应 cover
      var fit = '';
      if (new_form.img_fit == 'contain') {
        fit = 'aspectFit';
      } else if (new_form.img_fit == 'fill') {
        fit = 'scaleToFill';
      } else if (new_form.img_fit == 'cover') {
        fit = 'aspectFill';
      }
      var _new_style$common_sty = new_style.common_style,
        margin_left = _new_style$common_sty.margin_left,
        margin_right = _new_style$common_sty.margin_right,
        padding_left = _new_style$common_sty.padding_left,
        padding_right = _new_style$common_sty.padding_right;
      var width = sys_width - margin_left - margin_right - padding_left - padding_right - this.propOuterContainerPadding;
      var scale = width / 390;
      this.setData({
        form: new_form,
        new_style: new_style,
        seat_list: this.get_seat_list(new_form),
        new_list: new_form.carousel_list.concat(this.get_seat_list(new_form)),
        popup_width: block * 16 * 2 + 'rpx',
        // 视频的宽度，依照16:9比例来算
        popup_height: block * 9 * 2 + 'rpx',
        // 视频的高度
        style_container: this.propIsCommon ? (0, _common.common_styles_computer)(common_style) : '',
        // 公共样式显示
        style_img_container: this.propIsCommon ? (0, _common.common_img_computer)(common_style, this.propIndex) : '',
        // 公共样式显示
        img_style: new_form.carousel_type == 'inherit' ? '' : (0, _common.radius_computer)(new_style),
        // 图片的设置
        outer_img_style: new_form.carousel_type == 'inherit' ? (0, _common.radius_computer)(new_style) + 'overflow: hidden;' : '',
        indicator_style: (0, _common.get_indicator_style)(new_style),
        // 指示器的样式
        indicator_location_style: (0, _common.get_indicator_location_style)(new_style),
        dot_style: "bottom: ".concat(new_style.indicator_bottom * scale, "px;"),
        // 指示器位置
        video_img_style: "width:".concat(((new_style === null || new_style === void 0 ? void 0 : new_style.video_image_width) || 14) * 2, "rpx;height:").concat(((new_style === null || new_style === void 0 ? void 0 : new_style.video_image_height) || 14) * 2, "rpx;"),
        video_icon_size: "".concat(((new_style === null || new_style === void 0 ? void 0 : new_style.video_icon_size) || 14) * 2, "rpx"),
        img_fit: fit,
        // 图片风格 默认为aspectFill
        video_style: this.get_video_style(new_style),
        // 视频播放按钮显示逻辑   
        swiper_height: new_form.height * scale + 'px',
        // 轮播图高度
        swiper_bg_style: this.get_swiper_bg_style(new_form, 0),
        swiper_bg_img_style: this.get_swiper_bg_img_style(new_form, 0)
      });

      // 风格二显示逻辑
      if (new_form.carousel_type == 'card') {
        // this.$nextTick(() => {
        this.setData({
          previousMargin: '41px',
          nextMargin: '41px',
          animationData: 0
        });
        // });
      } else if (new_form.carousel_type != 'inherit') {
        // 风格三，四显示逻辑
        // this.$nextTick(() => {
        this.setData({
          nextMargin: '50px',
          slides_per_group: new_form.carousel_type == 'twoDragOne' ? 2 : 1
        });
        // });
      }
    },
    get_swiper_bg_style: function get_swiper_bg_style(form, actived_index) {
      var _form$carousel_list, _form$carousel_list$a;
      if (!this.propIsCommon) {
        return '';
      }
      var style = form === null || form === void 0 ? void 0 : (_form$carousel_list = form.carousel_list) === null || _form$carousel_list === void 0 ? void 0 : (_form$carousel_list$a = _form$carousel_list[actived_index]) === null || _form$carousel_list$a === void 0 ? void 0 : _form$carousel_list$a.style;
      if (style && !(0, _common.isEmpty)(style.color_list)) {
        var color_list = style.color_list;
        var list = color_list.filter(function (item) {
          return !(0, _common.isEmpty)(item.color);
        });
        if (list.length > 0) {
          try {
            return (0, _common.gradient_computer)(style);
          } catch (error) {
            return '';
          }
        }
        return '';
      }
      return '';
    },
    get_swiper_bg_img_style: function get_swiper_bg_img_style(form, actived_index) {
      if (!this.propIsCommon) {
        return '';
      }
      var _ref = (form === null || form === void 0 ? void 0 : form.carousel_list[actived_index]) || {},
        carousel_img = _ref.carousel_img,
        _ref$style = _ref.style,
        style = _ref$style === void 0 ? {} : _ref$style;
      // 如果是自定义的图片 判断图片是否存在
      if (!(0, _common.isEmpty)(carousel_img) && (style === null || style === void 0 ? void 0 : style.background_type) == 'carousel') {
        // 如果是使用轮播图，判断轮播图是否存在
        var data = {
          background_img: carousel_img,
          background_img_style: (style === null || style === void 0 ? void 0 : style.background_img_style) || '2'
        };
        return (0, _common.background_computer)(data) + (style.is_background_img_blur == '1' ? "filter: blur(14px);opacity: 0.6;" : '');
      } else if (!(0, _common.isEmpty)(style === null || style === void 0 ? void 0 : style.background_img)) {
        return (0, _common.background_computer)(style) + (style.is_background_img_blur == '1' ? "filter: blur(14px);opacity: 0.6;" : '');
      }
      return '';
    },
    get_seat_list: function get_seat_list(form) {
      var _seat_list, _seat_list2;
      if (form.carousel_list.length > 3) {
        return [];
      } else {
        var seat_list = [];
        var list = JSON.parse(JSON.stringify(form.carousel_list));
        switch (list.length) {
          case 1:
            seat_list = [].concat((0, _toConsumableArray2.default)(list), (0, _toConsumableArray2.default)(list), (0, _toConsumableArray2.default)(list));
            break;
          case 2:
            (_seat_list = seat_list).push.apply(_seat_list, (0, _toConsumableArray2.default)(list));
            break;
          case 3:
            (_seat_list2 = seat_list).push.apply(_seat_list2, (0, _toConsumableArray2.default)(list));
            break;
          default:
            break;
        }
        return seat_list;
      }
    },
    slideChange: function slideChange(e) {
      var actived_index = e.detail.current;
      if (e.detail.current > this.form.carousel_list.length - 1) {
        var seat_length = this.seat_list.length;
        if (this.form.carousel_list.length > 1) {
          actived_index = actived_index - seat_length;
        } else {
          actived_index = 0;
        }
      }
      if (!this.propIsCommon) {
        this.$emit('slideChange', actived_index);
      }
      this.setData({
        animationData: e.detail.current,
        actived_index: actived_index,
        swiper_bg_style: this.get_swiper_bg_style(this.form, actived_index),
        swiper_bg_img_style: this.get_swiper_bg_img_style(this.form, actived_index)
      });
    },
    get_video_style: function get_video_style(new_style) {
      var video_radius = new_style.video_radius,
        video_color_list = new_style.video_color_list,
        video_direction = new_style.video_direction,
        video_title_color = new_style.video_title_color,
        video_padding = new_style.video_padding;
      var style = "";
      if (!(0, _common.isEmpty)(video_radius)) {
        style += (0, _common.radius_computer)(video_radius);
      }
      var data = {
        color_list: video_color_list,
        direction: video_direction
      };
      style += (0, _common.gradient_computer)(data) + (0, _common.padding_computer)(video_padding) + "color: ".concat(video_title_color, ";box-sizing: border-box;");
      return style;
    },
    video_play: function video_play(e) {
      var list = e.currentTarget.dataset.value;
      if (!(0, _common.isEmpty)(list)) {
        this.$emit('onVideoPlay', list[0].url, this.popup_width, this.popup_height);
      }
    },
    url_open: function url_open(link) {
      app.globalData.url_event(link);
    }
  }
};
exports.default = _default2;
/* WEBPACK VAR INJECTION */}.call(this, __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-alipay/dist/index.js */ 1)["default"]))

/***/ }),

/***/ 1942:
/*!***********************************************************************************************************************************************************!*\
  !*** C:/Users/Administrator/Desktop/代码/支付宝/shopxo-uniapp/pages/diy/components/diy/carousel.vue?vue&type=style&index=0&id=223897f0&scoped=true&lang=scss& ***!
  \***********************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _D_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_8_oneOf_1_0_D_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_8_oneOf_1_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_2_D_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_8_oneOf_1_3_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_sass_loader_dist_cjs_js_ref_8_oneOf_1_4_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_5_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_carousel_vue_vue_type_style_index_0_id_223897f0_scoped_true_lang_scss___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!./node_modules/mini-css-extract-plugin/dist/loader.js??ref--8-oneOf-1-0!./node_modules/css-loader/dist/cjs.js??ref--8-oneOf-1-1!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--8-oneOf-1-2!./node_modules/postcss-loader/src??ref--8-oneOf-1-3!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/sass-loader/dist/cjs.js??ref--8-oneOf-1-4!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--8-oneOf-1-5!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./carousel.vue?vue&type=style&index=0&id=223897f0&scoped=true&lang=scss& */ 1943);
/* harmony import */ var _D_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_8_oneOf_1_0_D_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_8_oneOf_1_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_2_D_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_8_oneOf_1_3_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_sass_loader_dist_cjs_js_ref_8_oneOf_1_4_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_5_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_carousel_vue_vue_type_style_index_0_id_223897f0_scoped_true_lang_scss___WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_D_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_8_oneOf_1_0_D_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_8_oneOf_1_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_2_D_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_8_oneOf_1_3_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_sass_loader_dist_cjs_js_ref_8_oneOf_1_4_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_5_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_carousel_vue_vue_type_style_index_0_id_223897f0_scoped_true_lang_scss___WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _D_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_8_oneOf_1_0_D_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_8_oneOf_1_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_2_D_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_8_oneOf_1_3_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_sass_loader_dist_cjs_js_ref_8_oneOf_1_4_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_5_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_carousel_vue_vue_type_style_index_0_id_223897f0_scoped_true_lang_scss___WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _D_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_8_oneOf_1_0_D_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_8_oneOf_1_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_2_D_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_8_oneOf_1_3_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_sass_loader_dist_cjs_js_ref_8_oneOf_1_4_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_5_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_carousel_vue_vue_type_style_index_0_id_223897f0_scoped_true_lang_scss___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));
 /* harmony default export */ __webpack_exports__["default"] = (_D_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_8_oneOf_1_0_D_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_8_oneOf_1_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_2_D_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_8_oneOf_1_3_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_sass_loader_dist_cjs_js_ref_8_oneOf_1_4_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_5_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_carousel_vue_vue_type_style_index_0_id_223897f0_scoped_true_lang_scss___WEBPACK_IMPORTED_MODULE_0___default.a); 

/***/ }),

/***/ 1943:
/*!***************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/mini-css-extract-plugin/dist/loader.js??ref--8-oneOf-1-0!./node_modules/css-loader/dist/cjs.js??ref--8-oneOf-1-1!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--8-oneOf-1-2!./node_modules/postcss-loader/src??ref--8-oneOf-1-3!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/sass-loader/dist/cjs.js??ref--8-oneOf-1-4!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--8-oneOf-1-5!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!C:/Users/Administrator/Desktop/代码/支付宝/shopxo-uniapp/pages/diy/components/diy/carousel.vue?vue&type=style&index=0&id=223897f0&scoped=true&lang=scss& ***!
  \***************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin
    if(false) { var cssReload; }
  

/***/ })

}]);
;(my["webpackJsonp"] = my["webpackJsonp"] || []).push([
    'pages/diy/components/diy/carousel-create-component',
    {
        'pages/diy/components/diy/carousel-create-component':(function(module, exports, __webpack_require__){
            __webpack_require__('1')['createComponent'](__webpack_require__(1937))
        })
    },
    [['pages/diy/components/diy/carousel-create-component']]
]);
