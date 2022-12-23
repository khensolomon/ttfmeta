import { createApp } from "vue";
import { createPinia, mapStores } from "pinia";
import { useDataStore } from "./data.js";

// import VueRouter from "vue-router";

// Vue.config.productionTip = true;
// Vue.config.devtools = true;
// Vue.use(VueRouter);

const pinia = createPinia();

// const { filelist, metalist, loading, error } = storeToRefs(useDataStore());
const app = createApp({
  // useCounterStore,
  methods: {
    // metadata() {},
    onChange(evt) {
      // var files = evt.target.files;
      // const abc = this.dataStore;
      // console.log("onChange-files", abc.metalist.length, files, evt);
      var files = this.$refs.file.files;
      // this.filelist = [...this.filelist,...files];

      // const data = useDataStore();
      // var metalist = data.metalist;
      var metalist = this.dataStore.metas;
      // this.dataStore; this.dataStore.metas
      for (const e of files) {
        var reader = new FileReader();
        // var size = this.formatBytes(e.size);
        console.log("onChange", e);
        reader.onload = function(evt) {
          if (evt.target == null) {
            return;
          }

          var arrayBuffer = evt.target.result;
          if (typeof arrayBuffer == "string" || arrayBuffer == null) {
            return;
          }
          var len = arrayBuffer.byteLength;
          var formData = new DataView(arrayBuffer, 0, len);
          // window.ttfMeta.ttfInfo(formData,function(err,info){ console.log(err,info); })
          // console.log(arrayBuffer);
          // @ts-ignore
          window.ttfMeta
            .promise(formData)
            .then((meta) =>
              metalist.push({
                name: e.name,
                size: len,
                meta: meta,
              })
            )
            .catch((msg) =>
              metalist.push({
                name: e.name,
                msg: msg,
                meta: {},
              })
            );
        };
        reader.readAsArrayBuffer(e);
      }
      // NOTE: by reset a new file can be added
      evt.target.form.reset();
    },
    // remove(i) {
    //   this.metalist.splice(i, 1);
    // },
    /**
     * Add some visual fluff to show the user can drop its files
     * @param {*} evt
     */
    dragover(evt) {
      evt.preventDefault();
      // if (!evt.currentTarget.classList.contains("color-red")) {
      //   evt.currentTarget.classList.remove("color-blue");
      //   evt.currentTarget.classList.add("color-red");
      // }
    },
    /**
     * @param {*} evt
     * Clean up
     */
    dragleave(evt) {
      // evt.currentTarget.classList.add("color-blue");
      // evt.currentTarget.classList.remove("color-red");
    },
    /**
     * @param {*} evt
     * onChange -> Trigger the onChange event manually
     * Clean up
     */
    drop(evt) {
      evt.preventDefault();
      // this.$refs.file.files = evt.dataTransfer.files;
      // this.onChange();
      // evt.currentTarget.classList.add("color-blue");
      // evt.currentTarget.classList.remove("color-red");
    },
    formatBytes(a, b = 2) {
      if (0 === a) return "0 Byte";
      const c = 0 > b ? 0 : b,
        d = Math.floor(Math.log(a) / Math.log(1024));
      return (
        parseFloat((a / Math.pow(1024, d)).toFixed(c)) +
        " " +
        ["Bytes", "KB", "MB", "GB", "TB", "PB", "EB", "ZB", "YB"][d]
      );
    },
  },
  watch: {},
  // async created() {},
  // beforeCreate() {},
  // created() {},
  // beforeMount() {},
  // mounted () {},
  // render: (h) => h(layout),
  computed: {
    // note we are not passing an array, just one store after the other
    // each store will be accessible as its id + 'Store'
    ...mapStores(useDataStore),
  },
  // NOTE: without setup {useDataStore} can be accessed at {dataStore}
  // setup() {
  //   const data = useDataStore();
  //   data.count++;
  //   // with autocompletion ✨
  //   data.$patch({ count: data.count + 1 });
  //   // or using an action instead
  //   data.increment();
  //   return { data };
  // },
});

app.use(pinia);
app.mount("#app");
