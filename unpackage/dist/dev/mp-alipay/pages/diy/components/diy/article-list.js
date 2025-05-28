;my.defineComponent || (my.defineComponent = Component);(my["webpackJsonp"] = my["webpackJsonp"] || []).push([["pages/diy/components/diy/article-list"],{

/***/ 1961:
/*!*****************************************************************************************************!*\
  !*** C:/Users/Administrator/Desktop/代码/支付宝/shopxo-uniapp/pages/diy/components/diy/article-list.vue ***!
  \*****************************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _article_list_vue_vue_type_template_id_61254725_scoped_true___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./article-list.vue?vue&type=template&id=61254725&scoped=true& */ 1962);
/* harmony import */ var _article_list_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./article-list.vue?vue&type=script&lang=js& */ 1964);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _article_list_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _article_list_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__[key]; }) }(__WEBPACK_IMPORT_KEY__));
/* harmony import */ var _article_list_vue_vue_type_style_index_0_id_61254725_lang_scss_scoped_true___WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./article-list.vue?vue&type=style&index=0&id=61254725&lang=scss&scoped=true& */ 1966);
/* harmony import */ var _D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/runtime/componentNormalizer.js */ 52);

var renderjs





/* normalize component */

var component = Object(_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__["default"])(
  _article_list_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__["default"],
  _article_list_vue_vue_type_template_id_61254725_scoped_true___WEBPACK_IMPORTED_MODULE_0__["render"],
  _article_list_vue_vue_type_template_id_61254725_scoped_true___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"],
  false,
  null,
  "61254725",
  null,
  false,
  _article_list_vue_vue_type_template_id_61254725_scoped_true___WEBPACK_IMPORTED_MODULE_0__["components"],
  renderjs
)

component.options.__file = "pages/diy/components/diy/article-list.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ 1962:
/*!************************************************************************************************************************************************!*\
  !*** C:/Users/Administrator/Desktop/代码/支付宝/shopxo-uniapp/pages/diy/components/diy/article-list.vue?vue&type=template&id=61254725&scoped=true& ***!
  \************************************************************************************************************************************************/
/*! exports provided: render, staticRenderFns, recyclableRender, components */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_article_list_vue_vue_type_template_id_61254725_scoped_true___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--17-0!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/template.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./article-list.vue?vue&type=template&id=61254725&scoped=true& */ 1963);
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_article_list_vue_vue_type_template_id_61254725_scoped_true___WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_article_list_vue_vue_type_template_id_61254725_scoped_true___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "recyclableRender", function() { return _D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_article_list_vue_vue_type_template_id_61254725_scoped_true___WEBPACK_IMPORTED_MODULE_0__["recyclableRender"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "components", function() { return _D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_article_list_vue_vue_type_template_id_61254725_scoped_true___WEBPACK_IMPORTED_MODULE_0__["components"]; });



/***/ }),

/***/ 1963:
/*!************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--17-0!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/template.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!C:/Users/Administrator/Desktop/代码/支付宝/shopxo-uniapp/pages/diy/components/diy/article-list.vue?vue&type=template&id=61254725&scoped=true& ***!
  \************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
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
  var g0 = ["4"].includes(_vm.article_theme)
  var l0 = !g0
    ? _vm.__map(_vm.data_list, function (item, index) {
        var $orig = _vm.__get_orig(item)
        var g1 =
          _vm.field_show.includes("0") ||
          _vm.field_show.includes("1") ||
          _vm.field_show.includes("2") ||
          _vm.field_show.includes("3")
        var g2 = g1 ? _vm.field_show.includes("3") : null
        var g3 = g1 ? _vm.field_show.includes("2") : null
        var g4 = g1 ? _vm.field_show.includes("0") : null
        var g5 = g1 ? _vm.field_show.includes("1") : null
        return {
          $orig: $orig,
          g1: g1,
          g2: g2,
          g3: g3,
          g4: g4,
          g5: g5,
        }
      })
    : null
  var l2 = !!g0
    ? _vm.__map(_vm.article_carousel_list, function (item1, index1) {
        var $orig = _vm.__get_orig(item1)
        var l1 = _vm.__map(item1.split_list, function (item, index) {
          var $orig = _vm.__get_orig(item)
          var m0 = _vm.isEmpty(item)
          var g6 = !m0
            ? _vm.field_show.includes("3") && _vm.name_float == "1"
            : null
          var g7 = !m0
            ? _vm.field_show.includes("0") ||
              _vm.field_show.includes("1") ||
              _vm.field_show.includes("2") ||
              (_vm.field_show.includes("3") && _vm.name_float == "0")
            : null
          var g8 =
            !m0 && g7
              ? _vm.field_show.includes("3") && _vm.name_float == "0"
              : null
          var g9 = !m0 && g7 ? _vm.field_show.includes("2") : null
          var g10 =
            !m0 && g7
              ? (_vm.field_show.includes("3") && _vm.name_float == "0") ||
                _vm.field_show.includes("2")
              : null
          var g11 = !m0 && g7 ? _vm.field_show.includes("0") : null
          var g12 = !m0 && g7 ? _vm.field_show.includes("1") : null
          return {
            $orig: $orig,
            m0: m0,
            g6: g6,
            g7: g7,
            g8: g8,
            g9: g9,
            g10: g10,
            g11: g11,
            g12: g12,
          }
        })
        return {
          $orig: $orig,
          l1: l1,
        }
      })
    : null
  _vm.$mp.data = Object.assign(
    {},
    {
      $root: {
        g0: g0,
        l0: l0,
        l2: l2,
      },
    }
  )
}
var recyclableRender = false
var staticRenderFns = []
render._withStripped = true



/***/ }),

/***/ 1964:
/*!******************************************************************************************************************************!*\
  !*** C:/Users/Administrator/Desktop/代码/支付宝/shopxo-uniapp/pages/diy/components/diy/article-list.vue?vue&type=script&lang=js& ***!
  \******************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _D_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_article_list_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!./node_modules/babel-loader/lib!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--13-1!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/script.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./article-list.vue?vue&type=script&lang=js& */ 1965);
/* harmony import */ var _D_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_article_list_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_D_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_article_list_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _D_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_article_list_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _D_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_article_list_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));
 /* harmony default export */ __webpack_exports__["default"] = (_D_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_article_list_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0___default.a); 

/***/ }),

/***/ 1965:
/*!*************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--13-1!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/script.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!C:/Users/Administrator/Desktop/代码/支付宝/shopxo-uniapp/pages/diy/components/diy/article-list.vue?vue&type=script&lang=js& ***!
  \*************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";


Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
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
var subscriptIndex = function subscriptIndex() {
  __webpack_require__.e(/*! require.ensure | pages/diy/components/diy/modules/subscript/index */ "pages/diy/components/diy/modules/subscript/index").then((function () {
    return resolve(__webpack_require__(/*! @/pages/diy/components/diy/modules/subscript/index.vue */ 2243));
  }).bind(null, __webpack_require__)).catch(__webpack_require__.oe);
};
var system = app.globalData.get_system_info(null, null, true);
var sys_width = app.globalData.window_width_handle(system.windowWidth);
var _default2 = {
  components: {
    subscriptIndex: subscriptIndex
  },
  props: {
    propValue: {
      type: Object,
      default: function _default() {}
    },
    // 是否使用公共样式
    propIsCommonStyle: {
      type: Boolean,
      default: true
    },
    // 关键key
    propKey: {
      type: [String, Number],
      default: ''
    },
    // 组件渲染的下标
    propIndex: {
      type: Number,
      default: 1000000
    }
  },
  data: function data() {
    return {
      style_container: '',
      style_img_container: '',
      style: '',
      // 数据
      data_list: [],
      // 风格
      article_theme: '0',
      // 是否显示
      field_show: ['0', '1'],
      // 文章
      article_name: '',
      // 描述
      article_desc: '',
      // 日期
      article_date: '',
      // 浏览量
      article_page_view: '',
      // 内容圆角
      content_radius: '',
      // 图片圆角
      img_radius: '',
      // 内间距
      content_padding: '',
      // 内容间距
      content_spacing: '',
      // 文章间距
      article_spacing: '',
      // article_item_height: '',

      article_style: '',
      article_img_style: '',
      // 轮播图定时轮播
      interval_time: 2000,
      // 轮播图是否滚动
      is_roll: 1,
      article_theme_class: '',
      // 轮播高度
      carousel_height_computer: '',
      // 文章内容高度
      article_name_height_computer: '',
      // 文章名称浮动样式
      float_name_style: '',
      name_float: '0',
      // 图片大小
      img_size: '',
      // 文章轮播数据
      article_carousel_list: [],
      // 文章描述间距
      name_desc_space: 0,
      // 一行显示的数量
      slides_per_group: 1,
      next_margin: '0rpx',
      field_desc_row: '1'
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
    // 初始化数据
    init: function init() {
      var _new_style$value;
      var new_content = this.propValue.content || {};
      var new_style = this.propValue.style || {};
      // 描述样式
      var desc_size = new_style.desc_size;
      var desc_style = 'font-size:' + desc_size + 'px;line-height:' + desc_size + 'px;height:' + desc_size + 'px;color:' + new_style.desc_color + ';';
      if (new_content.field_desc_row == '2') {
        desc_style = 'font-size:' + desc_size + 'px;line-height:' + (desc_size > 0 ? desc_size + 3 : 0) + 'px;height:' + (desc_size > 0 ? (desc_size + 3) * 2 : 0) + 'px;color:' + new_style.desc_color + ';';
      }
      this.setData({
        field_desc_row: new_content.field_desc_row,
        name_float: !(0, _common.isEmpty)(new_content.name_float) ? new_content.name_float : '0',
        // 判断是自动还是手动
        data_list: new_content.data_type == '0' ? new_content.data_list : new_content.data_auto_list && new_content.data_auto_list.length > 0 ? new_content.data_auto_list.map(function (item) {
          return {
            id: (0, _common.get_math)(),
            new_title: '',
            new_cover: [],
            data: item
          };
        }) : [],
        article_theme_class: this.article_theme_class_computer(new_content.theme),
        article_theme: new_content.theme,
        field_show: new_content.field_show,
        // 样式
        article_name: 'font-size:' + new_style.name_size + 'px;' + 'font-weight:' + new_style.name_weight + ';' + 'color:' + new_style.name_color + ';',
        article_desc: desc_style,
        article_date: 'font-size:' + new_style.time_size + 'px;' + 'font-weight:' + new_style.time_weight + ';' + 'color:' + new_style.time_color + ';',
        article_page_view: 'font-size:' + new_style.page_view_size + 'px;' + 'font-weight:' + new_style.page_view_weight + ';' + 'color:' + new_style.page_view_color + ';',
        content_radius: (0, _common.radius_computer)(new_style.content_radius),
        img_radius: (0, _common.radius_computer)(new_style.img_radius),
        // 内间距
        content_padding: (0, _common.padding_computer)(new_style.padding),
        // 内容间距
        content_spacing: "gap: ".concat(new_style.content_spacing, "px;"),
        // 文章间距
        article_spacing: "gap: ".concat(new_style.article_spacing, "px;"),
        // 描述间距
        name_desc_space: parseInt(new_style.name_desc_space),
        next_margin: new_style.rolling_fashion == 'translation' ? '-' + new_style.article_spacing_margin + 'px' : '0rpx',
        // 文章内容高度
        slides_per_group: new_style.rolling_fashion == 'translation' ? Number(new_content.carousel_col) + 1 : 1
      });
      // 默认数据
      var product_style_list = [{
        name: '单列展示',
        value: '0',
        width: 110,
        height: 83
      }, {
        name: '两列展示（纵向）',
        value: '1',
        width: 180,
        height: 180
      }, {
        name: '大图展示',
        value: '2',
        width: 0,
        height: 180
      }, {
        name: '无图模式',
        value: '3',
        width: 0,
        height: 0
      }, {
        name: '左右滑动展示',
        value: '4',
        width: 0,
        height: 0
      }];
      var scale = sys_width / 390;
      var img_style = "";
      if (['0'].includes(new_content.theme)) {
        // 图片宽度
        if (typeof new_style.content_img_width == 'number') {
          img_style += "width: ".concat(new_style.content_img_width * scale, "px;");
        } else {
          var list = product_style_list.filter(function (item) {
            return item.value == new_content.theme;
          });
          if (list.length > 0) {
            img_style += "width: ".concat(list[0].width * scale, "px;");
          } else {
            img_style += 'width: auto;';
          }
        }
      }
      if (!['3', '4'].includes(new_content.theme)) {
        // 图片宽度
        if (typeof new_style.content_img_height == 'number') {
          img_style += "height: ".concat(new_style.content_img_height * scale, "px;");
        } else {
          var _list = product_style_list.filter(function (item) {
            return item.value == new_content.theme;
          });
          if (_list.length > 0) {
            img_style += "height: ".concat(_list[0].height * scale, "px;");
          } else {
            img_style += 'height: auto;';
          }
        }
      }
      // 背景图的处理
      var article_data = {
        background_img_style: (new_style === null || new_style === void 0 ? void 0 : new_style.article_background_img_style) || '',
        background_img: (new_style === null || new_style === void 0 ? void 0 : new_style.article_background_img) || ''
      };
      var article_margin = ((_new_style$value = new_style.value) === null || _new_style$value === void 0 ? void 0 : _new_style$value.margin) || _common.old_margin;
      var margin_width = article_margin.margin_left + article_margin.margin_right;
      // 渐变效果
      var all_style = (0, _common.gradient_handle)((new_style === null || new_style === void 0 ? void 0 : new_style.article_color_list) || [], (new_style === null || new_style === void 0 ? void 0 : new_style.article_direction) || '') + (0, _common.margin_computer)(article_margin) + (0, _common.box_shadow_computer)(new_style) + (0, _common.border_computer)(new_style);
      // 文章样式
      if (this.article_theme == '0') {
        this.setData({
          img_size: img_style,
          article_style: this.content_radius + all_style,
          article_img_style: this.content_spacing + this.content_padding + (0, _common.background_computer)(article_data)
        });
      } else if (this.article_theme == '1') {
        this.setData({
          img_size: img_style,
          article_style: "width: calc(50% - ".concat(new_style.article_spacing + margin_width * 2 / 2, "px);") + this.content_radius + all_style,
          article_img_style: (0, _common.background_computer)(article_data)
        });
      } else if (this.article_theme == '2') {
        this.setData({
          img_size: img_style,
          article_style: this.content_radius + all_style,
          article_img_style: (0, _common.background_computer)(article_data)
        });
      } else if (this.article_theme == '3') {
        this.setData({
          style: "padding: 0 ".concat(new_style.content_spacing, "px;background:#fff;") + this.content_radius
        });
      } else if (this.article_theme == '4') {
        // 更新轮播图的key，确保更换时能重新更新轮播图
        var temp_carousel_col = new_content.carousel_col || '1';
        // 计算间隔的空间。(gap * gap数量) / 模块数量
        var gap = temp_carousel_col !== '0' ? (new_style.article_spacing * temp_carousel_col - 1 + margin_width * temp_carousel_col) / temp_carousel_col : '0';
        var multicolumn_columns_width = new_style.rolling_fashion == 'translation' ? "margin-right: ".concat(new_style.article_spacing + article_margin.margin_right, "px;width:100%;") : "width:calc(".concat(100 / (Number(temp_carousel_col) + 1), "% - ").concat(gap * 2, "rpx);min-width:calc(").concat(100 / (Number(temp_carousel_col) + 1), "% - ").concat(gap * 2, "rpx);");
        var _new_style$name_bg_co = new_style.name_bg_color_list,
          name_bg_color_list = _new_style$name_bg_co === void 0 ? [] : _new_style$name_bg_co,
          _new_style$name_bg_di = new_style.name_bg_direction,
          name_bg_direction = _new_style$name_bg_di === void 0 ? '180deg' : _new_style$name_bg_di,
          name_bg_radius = new_style.name_bg_radius,
          name_bg_padding = new_style.name_bg_padding,
          name_bg_margin = new_style.name_bg_margin;
        var data = {
          color_list: name_bg_color_list,
          direction: name_bg_direction
        };
        var location = 'position:absolute;bottom:0;left:0;right:0;';
        // 每页显示的数量
        var num = Number(temp_carousel_col) + 1;
        // 轮播宽度
        this.setData({
          // 滚动时间
          interval_time: (new_style.interval_time || 2) * 1000,
          // 是否滚动修改
          is_roll: new_style.is_roll,
          // article_item_height: `height: ${new_style.article_height }px`,
          article_style: this.content_radius + all_style + multicolumn_columns_width,
          // 轮播高度
          carousel_height_computer: new_style.article_height * scale + 'px',
          // 文章内容高度
          article_name_height_computer: "height:".concat(new_style.name_size * 2.4 * 2, "rpx;line-height:").concat(new_style.name_size * 1.2 * 2, "rpx;"),
          float_name_style: (0, _common.gradient_computer)(data) + (!(0, _common.isEmpty)(name_bg_radius) ? (0, _common.radius_computer)(name_bg_radius) : '') + (!(0, _common.isEmpty)(name_bg_padding) ? (0, _common.padding_computer)(name_bg_padding) : '') + (!(0, _common.isEmpty)(name_bg_padding) ? (0, _common.margin_computer)(name_bg_margin) : '') + location,
          article_img_style: (0, _common.background_computer)(article_data),
          article_carousel_list: (0, _common.get_swiper_list)(this.data_list, num, new_style.rolling_fashion)
        });
      }
      if (this.propIsCommonStyle) {
        this.setData({
          style_container: (0, _common.common_styles_computer)(new_style.common_style),
          style_img_container: (0, _common.common_img_computer)(new_style.common_style, this.propIndex)
        });
      }
    },
    // 文章主题样式
    article_theme_class_computer: function article_theme_class_computer(theme) {
      switch (theme) {
        case '0':
          return 'style1 flex-col';
        case '1':
          return 'style2 flex-row flex-wrap';
        case '2':
          return 'style3 flex-col';
        case '3':
          return 'style4 flex-col';
        default:
          return 'style5';
      }
    },
    // 跳转链接
    url_event: function url_event(e) {
      app.globalData.url_event(e);
    }
  }
};
exports.default = _default2;

/***/ }),

/***/ 1966:
/*!***************************************************************************************************************************************************************!*\
  !*** C:/Users/Administrator/Desktop/代码/支付宝/shopxo-uniapp/pages/diy/components/diy/article-list.vue?vue&type=style&index=0&id=61254725&lang=scss&scoped=true& ***!
  \***************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _D_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_8_oneOf_1_0_D_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_8_oneOf_1_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_2_D_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_8_oneOf_1_3_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_sass_loader_dist_cjs_js_ref_8_oneOf_1_4_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_5_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_article_list_vue_vue_type_style_index_0_id_61254725_lang_scss_scoped_true___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!./node_modules/mini-css-extract-plugin/dist/loader.js??ref--8-oneOf-1-0!./node_modules/css-loader/dist/cjs.js??ref--8-oneOf-1-1!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--8-oneOf-1-2!./node_modules/postcss-loader/src??ref--8-oneOf-1-3!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/sass-loader/dist/cjs.js??ref--8-oneOf-1-4!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--8-oneOf-1-5!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./article-list.vue?vue&type=style&index=0&id=61254725&lang=scss&scoped=true& */ 1967);
/* harmony import */ var _D_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_8_oneOf_1_0_D_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_8_oneOf_1_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_2_D_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_8_oneOf_1_3_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_sass_loader_dist_cjs_js_ref_8_oneOf_1_4_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_5_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_article_list_vue_vue_type_style_index_0_id_61254725_lang_scss_scoped_true___WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_D_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_8_oneOf_1_0_D_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_8_oneOf_1_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_2_D_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_8_oneOf_1_3_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_sass_loader_dist_cjs_js_ref_8_oneOf_1_4_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_5_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_article_list_vue_vue_type_style_index_0_id_61254725_lang_scss_scoped_true___WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _D_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_8_oneOf_1_0_D_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_8_oneOf_1_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_2_D_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_8_oneOf_1_3_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_sass_loader_dist_cjs_js_ref_8_oneOf_1_4_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_5_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_article_list_vue_vue_type_style_index_0_id_61254725_lang_scss_scoped_true___WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _D_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_8_oneOf_1_0_D_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_8_oneOf_1_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_2_D_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_8_oneOf_1_3_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_sass_loader_dist_cjs_js_ref_8_oneOf_1_4_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_5_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_article_list_vue_vue_type_style_index_0_id_61254725_lang_scss_scoped_true___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));
 /* harmony default export */ __webpack_exports__["default"] = (_D_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_8_oneOf_1_0_D_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_8_oneOf_1_1_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_2_D_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_8_oneOf_1_3_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_sass_loader_dist_cjs_js_ref_8_oneOf_1_4_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_5_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_D_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_article_list_vue_vue_type_style_index_0_id_61254725_lang_scss_scoped_true___WEBPACK_IMPORTED_MODULE_0___default.a); 

/***/ }),

/***/ 1967:
/*!*******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/mini-css-extract-plugin/dist/loader.js??ref--8-oneOf-1-0!./node_modules/css-loader/dist/cjs.js??ref--8-oneOf-1-1!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--8-oneOf-1-2!./node_modules/postcss-loader/src??ref--8-oneOf-1-3!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/sass-loader/dist/cjs.js??ref--8-oneOf-1-4!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--8-oneOf-1-5!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!C:/Users/Administrator/Desktop/代码/支付宝/shopxo-uniapp/pages/diy/components/diy/article-list.vue?vue&type=style&index=0&id=61254725&lang=scss&scoped=true& ***!
  \*******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin
    if(false) { var cssReload; }
  

/***/ })

}]);
;(my["webpackJsonp"] = my["webpackJsonp"] || []).push([
    'pages/diy/components/diy/article-list-create-component',
    {
        'pages/diy/components/diy/article-list-create-component':(function(module, exports, __webpack_require__){
            __webpack_require__('1')['createComponent'](__webpack_require__(1961))
        })
    },
    [['pages/diy/components/diy/article-list-create-component']]
]);
