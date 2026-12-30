
;(function ( $, window, document, undefined ) {

    var pluginName = 'leaflet',
        _search = '.waxed-leaflet',
        _api = [],
        defaults = {
            propertyName: "value"
        },
        inited = false
        ;

    let allowedPopupParams = {
        'pane':'string',
        'offset':'point',
        'maxWidth':'number',
        'minWidth':'number',
        'maxHeight':'number',
        'autoPan':'boolean',
        'autoPanPaddingTopLeft':'point',
        'autoPanPaddingBottomRight':'point',
        'autoPanPadding':'point',
        'keepInView':'boolean',
        'closeButton':'boolean',
        'autoClose':'boolean',
        'closeOnEscapeKey':'boolean',
        'closeOnClick':'boolean',
        'className':'string',
        'interactive':'boolean'
      };


    // The standard marker of Leaflet. The pictures are here, because their
    // files are not reachable in development, nor after compilation.
    const markerPictures = {
      iconUrl: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABkAAAApCAYAAADAk4LOAAAFgUlEQVR4Aa1XA5BjWRTN2oW17d3YaZtr2962HUzbDNpjszW24mRt28p47v7zq/bXZtrp/lWnXr337j3nPCe85NcypgSFdugCpW5YoDAMRaIMqRi6aKq5E3YqDQO3qAwjVWrD8Ncq/RBpykd8oZUb/kaJutow8r1aP9II0WmLKLIsJyv1w/kqw9Ch2MYdB++12Onxee/QMwvf4/Dk/Lfp/i4nxTXtOoQ4pW5Aj7wpici1A9erdAN2OH64x8OSP9j3Ft3b7aWkTg/Fm91siTra0f9on5sQr9INejH6CUUUpavjFNq1B+Oadhxmnfa8RfEmN8VNAsQhPqF55xHkMzz3jSmChWU6f7/XZKNH+9+hBLOHYozuKQPxyMPUKkrX/K0uWnfFaJGS1QPRtZsOPtr3NsW0uyh6NNCOkU3Yz+bXbT3I8G3xE5EXLXtCXbbqwCO9zPQYPRTZ5vIDXD7U+w7rFDEoUUf7ibHIR4y6bLVPXrz8JVZEql13trxwue/uDivd3fkWRbS6/IA2bID4uk0UpF1N8qLlbBlXs4Ee7HLTfV1j54APvODnSfOWBqtKVvjgLKzF5YdEk5ewRkGlK0i33Eofffc7HT56jD7/6U+qH3Cx7SBLNntH5YIPvODnyfIXZYRVDPqgHtLs5ABHD3YzLuespb7t79FY34DjMwrVrcTuwlT55YMPvOBnRrJ4VXTdNnYug5ucHLBjEpt30701A3Ts+HEa73u6dT3FNWwflY86eMHPk+Yu+i6pzUpRrW7SNDg5JHR4KapmM5Wv2E8Tfcb1HoqqHMHU+uWDD7zg54mz5/2BSnizi9T1Dg4QQXLToGNCkb6tb1NU+QAlGr1++eADrzhn/u8Q2YZhQVlZ5+CAOtqfbhmaUCS1ezNFVm2imDbPmPng5wmz+gwh+oHDce0eUtQ6OGDIyR0uUhUsoO3vfDmmgOezH0mZN59x7MBi++WDL1g/eEiU3avlidO671bkLfwbw5XV2P8Pzo0ydy4t2/0eu33xYSOMOD8hTf4CrBtGMSoXfPLchX+J0ruSePw3LZeK0juPJbYzrhkH0io7B3k164hiGvawhOKMLkrQLyVpZg8rHFW7E2uHOL888IBPlNZ1FPzstSJM694fWr6RwpvcJK60+0HCILTBzZLFNdtAzJaohze60T8qBzyh5ZuOg5e7uwQppofEmf2++DYvmySqGBuKaicF1blQjhuHdvCIMvp8whTTfZzI7RldpwtSzL+F1+wkdZ2TBOW2gIF88PBTzD/gpeREAMEbxnJcaJHNHrpzji0gQCS6hdkEeYt9DF/2qPcEC8RM28Hwmr3sdNyht00byAut2k3gufWNtgtOEOFGUwcXWNDbdNbpgBGxEvKkOQsxivJx33iow0Vw5S6SVTrpVq11ysA2Rp7gTfPfktc6zhtXBBC+adRLshf6sG2RfHPZ5EAc4sVZ83yCN00Fk/4kggu40ZTvIEm5g24qtU4KjBrx/BTTH8ifVASAG7gKrnWxJDcU7x8X6Ecczhm3o6YicvsLXWfh3Ch1W0k8x0nXF+0fFxgt4phz8QvypiwCCFKMqXCnqXExjq10beH+UUA7+nG6mdG/Pu0f3LgFcGrl2s0kNNjpmoJ9o4B29CMO8dMT4Q5ox8uitF6fqsrJOr8qnwNbRzv6hSnG5wP+64C7h9lp30hKNtKdWjtdkbuPA19nJ7Tz3zR/ibgARbhb4AlhavcBebmTHcFl2fvYEnW0ox9xMxKBS8btJ+KiEbq9zA4RthQXDhPa0T9TEe69gWupwc6uBUphquXgf+/FrIjweHQS4/pduMe5ERUMHUd9xv8ZR98CxkS4F2n3EUrUZ10EYNw7BWm9x1GiPssi3GgiGRDKWRYZfXlON+dfNbM+GgIwYdwAAAAASUVORK5CYII=',
      iconRetinaUrl: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADIAAABSCAMAAAAhFXfZAAAC91BMVEVMaXEzeak2f7I4g7g3g7cua5gzeKg8hJo3grY4g7c3grU0gLI2frE0daAubJc2gbQwd6QzeKk2gLMtd5sxdKIua5g1frA2f7IydaM0e6w2fq41fK01eqo3grgubJgta5cxdKI1f7AydaQydaMxc6EubJgvbJkwcZ4ubZkwcJwubZgubJcydqUydKIxapgubJctbJcubZcubJcvbJYubJcvbZkubJctbJctbZcubJg2f7AubJcrbZcubJcubJcua5g3grY0fq8ubJcubJdEkdEwhsw6i88vhswuhcsuhMtBjMgthMsrg8srgss6is8qgcs8i9A9iMYtg8spgcoogMo7hcMngMonf8olfso4gr8kfck5iM8jfMk4iM8he8k1fro7itAgesk2hs8eecgzfLcofssdeMg0hc4cd8g2hcsxeLQbdsgZdcgxeLImfcszhM0vda4xgckzhM4xg84wf8Yxgs4udKsvfcQucqhUndROmdM1fK0wcZ8vb5w0eqpQm9MzeKhXoNVcpdYydKNWn9VZotVKltJFjsIwcJ1Rms9OlslLmtH///8+kc9epdYzd6dbo9VHkMM2f7FHmNBClM8ydqVcpNY9hro3gLM9hLczealQmcw3fa46f7A8gLMxc6I3eagyc6FIldJMl9JSnNRSntNNl9JPnNJFi75UnM9ZodVKksg8kM45jc09e6ZHltFBk883gbRBh7pDk9EwcaBzn784g7dKkcY2i81Om9M7j85Llc81is09g7Q4grY/j9A0eqxKmdFFltBEjcXf6fFImdBCiLxJl9FGlNFBi78yiMxVndEvbpo6js74+vx+psPP3+o/ks5HkcpGmNCjwdZCkNDM3ehYoNJEls+lxNkxh8xHks0+jdC1zd5Lg6r+/v/H2ufz9/o3jM3t8/edvdM/k89Th61OiLBSjbZklbaTt9BfptdjmL1AicBHj8hGk9FAgK1dkLNTjLRekrdClc/k7fM0icy0y9tgp9c4jc2NtM9Dlc8zicxeXZn3AAAAQ3RSTlMAHDdTb4yPA+LtnEQmC4L2EmHqB7XA0d0sr478x4/Yd5i1zOfyPkf1sLVq4Nh3FvjxopQ2/STNuFzUwFIwxKaejILpIBEV9wAABhVJREFUeF6s1NdyFEcYBeBeoQIhRAkLlRDGrhIgY3BJL8CVeKzuyXFzzjkn5ZxzzuScg3PO8cKzu70JkO0LfxdTU//pM9vTu7Xgf6KqOVTb9X7toRrVEfBf1HTVjZccrT/2by1VV928Yty9ZbVuucdz90frG8DBjl9pVApbOstvmMuvVgaNXSfAAd6pGxpy6yxf5ph43pS/4f3uoaGm2rdu72S9xzOvMymkZFq/ptDrk90mhW7e4zl7HLzhxGWPR20xmSxJ/VqldG5m9XhaVOA1DadsNh3Pu5L2N6QtPO/32JpqQBVVk20oy/Pi2s23WEvyfHbe1thadVQttvm7Llf65gGmXK67XtupyoM7HQhmXdLS8oGWJNeOJ3C5fG5XCEJnkez3/oFdsvgJ4l2ANZwhrJKk/7OSXa+3Vw2WJMlKnGkobouYk6T0TyX30klOUnTD9HJ5qpckL3EW/w4XF3Xd0FGywXUrstrclVsqz5Pd/sXFYyDnPdrLcQODmGOK47IZb4CmibmMn+MYRzFZ5jg33ZL/EJrWcszHmANy3ARBK/IXtciJy8VsitPSdE3uuHxzougojcUdr8/32atnz/ev3f/K5wtpxUTpcaI45zusVDpYtZi+jg0oU9b3x74h7+n9ABvYEZeKaVq0sh0AtLKsFtqNBdeT0MrSzwwlq9+x6xAO4tgOtSzbCjrNQQiNvQUbUEubvzBUeGw26yDCsRHCoLkTHDa7IdOLIThs/gHvChszh2CimE8peRs47cxANI0lYNB5y1DljpOF0IhzBDPOZnDOqYYbeGKECbPzWnXludPphw5c2YBq5zlwXphIbO4VDCZ0gnPfUO1TwZoYwAs2ExPCedAu9DAjfQUjzITQb3jNj0KG2Sgt6BHaQUdYzWz+XmBktOHwanXjaSTcwwziBcuMOtwBmqPrTOxFQR/DRKKPqyur0aiW6cULYsx6tBm0jXpR/AUWR6HRq9WVW6MRhIq5jLyjbaCTDCijyYJNpCajdyobP/eTw0iexBAKkJ3gA5KcQb2zBXsIBckn+xVv8jkZSaEFHE+jFEleAEfayRU0MouNoBmB/L50Ai/HSLIHxcrpCvnhSQAuakKp2C/YbCylJjXRVy/z3+Kv/RrNcCo+WUzlVEhzKffnTQnxeN9fWF88fiNCUdSTsaufaChKWInHeysygfpIqagoakW+vV20J8uyl6TyNKEZWV4oRSPyCkWpgOLSbkCObT8o2r6tlG58HQquf6O0v50tB7JM7F4EORd2dx/K0w/KHsVkLPaoYrwgP/y7krr3SSMA4zj+OBgmjYkxcdIJQyQRKgg2viX9Hddi9UBb29LrKR7CVVEEEXWojUkXNyfTNDE14W9gbHJNuhjDettN3ZvbOvdOqCD3Jp/9l+/wJE+9PkYGjx/fqkys3S2rMozM/o2106rfMUINo6hVqz+eu/hd1c4xTg0TAfy5kV+4UG6+IthHTU9woWmxuKNbTfuCSfovBCxq7EtHqvYL4Sm6F8GVxsSXHMQ07TOi1DKtZxjWaaIyi4CXWjxPccUw8WVbMYY5wxC1mzEyXMJWkllpRloi+Kkoq69sxBTlElF6aAxYUbjXNlhlDZilDnM4U5SlN5biRsRHnbx3mbeWjEh4mEyiuJDl5XcWVmX5GvNkFgLWZM5qwsop4/AWfLhU1cR7k1VVvcYCWRkOI6Xy5gmnphCYIkvzuNYzHzosq2oNk2RtSs8khfUOfHIDgR6ysYBaMpl4uEgk2U/oJTs9AaTSwma7dT69geAE2ZpEjUsn2ieJNHeKfrI3EcAGJ2ZaNgVuC8EBctCLc57P5u5led6IOBkIYkuQMrmmjChs4VkfOerHqSBkPzZlhe06RslZ3zMjk2sscqKwY0RcjKK+LWbzd7KiHhkncs/siFJ+V5eXxD34B8nVuJEpGJNmxN2gH3vSvp7J70tF+D1Ej8qUJD1TkErAND2GZwTFg/LubvmgiBG3SOvdlsqFQrkEzJCL1rstlnVFROixZoDDSuXQFHESwVGlcuQcMb/b42NgjLowh5MTDFE3vNB5qStRIErdCQEh6pLPR92anSUb/wAIhldAaDMpGgAAAABJRU5ErkJggg==',
      shadowUrl: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACkAAAApCAQAAAACach9AAACMUlEQVR4Ae3ShY7jQBAE0Aoz/f9/HTMzhg1zrdKUrJbdx+Kd2nD8VNudfsL/Th///dyQN2TH6f3y/BGpC379rV+S+qqetBOxImNQXL8JCAr2V4iMQXHGNJxeCfZXhSRBcQMfvkOWUdtfzlLgAENmZDcmo2TVmt8OSM2eXxBp3DjHSMFutqS7SbmemzBiR+xpKCNUIRkdkkYxhAkyGoBvyQFEJEefwSmmvBfJuJ6aKqKWnAkvGZOaZXTUgFqYULWNSHUckZuR1HIIimUExutRxwzOLROIG4vKmCKQt364mIlhSyzAf1m9lHZHJZrlAOMMztRRiKimp/rpdJDc9Awry5xTZCte7FHtuS8wJgeYGrex28xNTd086Dik7vUMscQOa8y4DoGtCCSkAKlNwpgNtphjrC6MIHUkR6YWxxs6Sc5xqn222mmCRFzIt8lEdKx+ikCtg91qS2WpwVfBelJCiQJwvzixfI9cxZQWgiSJelKnwBElKYtDOb2MFbhmUigbReQBV0Cg4+qMXSxXSyGUn4UbF8l+7qdSGnTC0XLCmahIgUHLhLOhpVCtw4CzYXvLQWQbJNmxoCsOKAxSgBJno75avolkRw8iIAFcsdc02e9iyCd8tHwmeSSoKTowIgvscSGZUOA7PuCN5b2BX9mQM7S0wYhMNU74zgsPBj3HU7wguAfnxxjFQGBE6pwN+GjME9zHY7zGp8wVxMShYX9NXvEWD3HbwJf4giO4CFIQxXScH1/TM+04kkBiAAAAAElFTkSuQmCC'
    };

    function isPoint(v) {
      return Array.isArray(v) && (v.length == 2)
        && (typeof v[0] == 'number') && (typeof v[1] == 'number');
    }

    // [lat, lng] or {lat, lng}; numbers can be also in a text, as from a database
    function toPosition(v) {
      if ((!v) || (typeof v != 'object')) return null;
      const a = Array.isArray(v) ? [v[0], v[1]] : [v.lat, v.lng];
      const p = a.map(parseFloat);
      return (isFinite(p[0]) && isFinite(p[1])) ? p : null;
    }

    function isAllowed(type, v) {
      return (type == 'point') ? isPoint(v) : (typeof v == type);
    }

    function has(o, key) {
      return Object.prototype.hasOwnProperty.call(o, key);
    }

    /**
     * Content of a popup. The "txt" is a plain text, so it is safe
     * for texts from users. Only the "html" is shown as HTML.
     */
    function popupContent(o) {
      if (typeof o.html == 'string') return o.html;
      if (typeof o.txt != 'string') return null;
      const el = document.createElement('div');
      el.style.whiteSpace = 'pre-line';
      el.textContent = o.txt;
      return el;
    }


    function Instance(pluggable,element,dd){
      var that = this;
      this.pluggable = pluggable;
      this.element = element;
      this.o = element;
      this.t = 'leaflet';
      this.dd = dd;
      this.name = '';
      this.icons = {
      };
      this.points = [];
      this.pointGroups = {};
      this.layerGroups = {};
      this.cfg = {
      };
      this.interactive = true;

      this.invalidate = function(RECORD){

      },

      this.setRecord = function(RECORD){
        if ((typeof that.dd.name == 'undefined')||(!that.map)) return;
        var rec = that.pluggable.getvar(that.dd.name, RECORD);
        if ((typeof rec != 'object')||(!rec)) { return; };

        if (rec.clearMarkers === true) {
          that.map.eachLayer((layer) => {
            if (layer instanceof L.Marker) {
               layer.remove();
            }
          });
          that.points = [];
          that.pointGroups = {};
          that.layerGroups = {};
        } else if ((typeof rec.clearMarkers == 'string')
          &&(has(that.layerGroups, rec.clearMarkers))) {
          const old = that.pointGroups[rec.clearMarkers];
          that.layerGroups[rec.clearMarkers].eachLayer((layer) => {
            layer.remove();
          });
          that.points = that.points.filter((p) => !old.includes(p));
          delete that.pointGroups[rec.clearMarkers];
          delete that.layerGroups[rec.clearMarkers];
        }

        if (typeof rec.icons == 'object') {
          for (var x in rec.icons) {
            that._addIcon(x, rec.icons[x]);
          };
        };

        if (Array.isArray(rec.markers)) {
          for (var i = 0; i < rec.markers.length; i++ ) {
            that._marker(rec.markers[i]);
          };
        };

        if ((typeof rec.popup == 'object')&&(rec.popup)) {
          that._popup(rec.popup);
        };

        if ((typeof rec.markerPopup == 'object')&&(rec.markerPopup)) {
          that._markerPopup(rec.markerPopup);
        };

        if ((typeof rec.view == 'object')&&(rec.view)) {
          that._view(rec.view);
        };


        if ((typeof rec.focus == 'boolean')&&(rec.focus)&&(that.points.length > 1)) {
          that._fit(that.points);
        } else if (
          (typeof rec.focus == 'string')
          &&(has(that.pointGroups, rec.focus))
          &&(that.pointGroups[rec.focus].length > 1)
        ) {
          that._fit(that.pointGroups[rec.focus]);
        };

      },

      this._fit = function(points) {
        that.map.fitBounds(points);
        setTimeout(function(){
          if (that.map) that.map.fitBounds(points);
        },1000);
      },

      // opens the popup of a marker: {point: point_id, group: 'optional'}
      this._markerPopup = function(o) {
        const layers = (typeof o.group == 'string')
          ? (has(that.layerGroups, o.group) ? that.layerGroups[o.group] : null)
          : that.map;
        if (!layers) return;
        let found = null;
        layers.eachLayer((layer) => {
          if ((!found) && (layer instanceof L.Marker) && (layer.getPopup())
            && (String(layer.options.point_id) === String(o.point))) {
            found = layer;
          }
        });
        if (found) found.openPopup();
      },


      this._addIcon = function(name, o) {
        if (typeof name != 'string') return;
        if (typeof o == 'string') o = {iconUrl: o};
        if ((typeof o != 'object')||(!o)||(!o.iconUrl)) return;
        this.icons[name] = L.icon(o);

        /*
        iconUrl: '/img/icons/point.png'
        iconSize: [38, 95],
        iconAnchor: [22, 94],
        popupAnchor: [-3, -76],
        shadowUrl: 'my-icon-shadow.png',
        shadowSize: [68, 95],
        shadowAnchor: [22, 94]
        */
      },

      this.free = function() {
        $(window).off('scroll', that._onscroll);
        if (that.map) {
          that.map.remove();
          that.map = null;
        }
      },

      this._onscroll = function() {
        that.disableInteraction();
      },


      this.disableInteraction = function() {
        if (!this.interactive) return;
        //console.log('DISABLING!!!', that.map);
        that.map.dragging.disable();
        that.map.touchZoom.disable();
        that.map.doubleClickZoom.disable();
        that.map.scrollWheelZoom.disable();
        that.map.boxZoom.disable();
        that.map.keyboard.disable();
        if (that.map.tap) that.map.tap.disable();
        $(that.element).css('cursor', 'default');
        this.interactive = false;
      },

      this.enableInteraction = function() {
        if (this.interactive) return;
        that.map.dragging.enable();
        that.map.touchZoom.enable();
        that.map.doubleClickZoom.enable();
        that.map.scrollWheelZoom.enable();
        that.map.boxZoom.enable();
        that.map.keyboard.enable();
        if (that.map.tap) that.map.tap.enable();
        $(that.element).css('cursor', 'grab');
        this.interactive = true;
      },

      this._tileLayer = function() {

        if (typeof that.dd.tiles == 'string') {

          //var url = decodeURIComponent(that.dd.tiles).replace(/\[/g, '{').replace(/\]/g, '}');
          var url = that.dd.tiles;
          try {
            url = decodeURIComponent(url);
          } catch (e) {
            // there is a % which isn't an encoded character
          };
          url = url.replace(/\[/g, '{').replace(/\]/g, '}');
          //console.log(url);

        }  else {

          var url = 'https://api.tiles.mapbox.com/v4/{id}/{z}/{x}/{y}.png?access_token={accessToken}';

        };

        var cfg = {
          attribution: that.dd.attribution
          //maxZoom: 18,
          //id: 'mapbox.streets',
          //accessToken: 'your.mapbox.access.token'
        };

        if (typeof that.dd.maxZoom == 'number') {
          cfg.maxZoom = that.dd.maxZoom;
        };

        if (typeof that.dd.accessToken == 'string') {
          cfg.accessToken = that.dd.accessToken;
        };

        if (typeof that.dd.idt == 'string') {
          cfg.id = that.dd.idt;
        };


        new L.TileLayer(url, cfg).addTo(that.map);

      },

      this._marker = function(o) {
        const pos = toPosition(o.pos);
        if (!pos) {
          return;
        };
        this.points.push(pos);
        if (typeof o.group == 'string') {
          if (!has(this.pointGroups, o.group)) {
            this.pointGroups[o.group] = [];
          };
          this.pointGroups[o.group].push(pos);
        };

        //{icon: that.icons[o.icon]}
        var setup = {};
        if ((typeof o.icon == 'string')&&(has(this.icons, o.icon))) {
          setup.icon = this.icons[o.icon];
        };
        if (typeof o.zIndex == 'number') {
          setup.zIndexOffset = o.zIndex;
        };
        if ((typeof o.point_id == 'string')||(typeof o.point_id == 'number')) {
          setup.point_id = o.point_id;
        };

        //var m = L.marker(o.pos, setup);
        var m = new that.CustomMarker(pos, setup);
        if (typeof o.group == 'string') {
          if (!has(this.layerGroups, o.group)) {
            this.layerGroups[o.group] = L.layerGroup([]);
          };
          this.layerGroups[o.group].addLayer(m);
        };
        m.addTo(that.map);
        const content = popupContent(o);
        if (content !== null) m.bindPopup(content);

        // a double click is also two clicks, so wait before sending the click
        let timer = null;
        m.on('click', function(e){
          //console.log('click', e.latlng, o.point_id, arguments);
          clearTimeout(timer);
          timer = setTimeout(function() {
            that.pluggable.sendData({
              position:e.latlng.lat+':'+e.latlng.lng,
              point:o.point_id,
              action:that.dd.name+'/marker/click'
            }, that.dd.url, that);
          }, 300);
        });
        m.on('dblclick', function(e){
          //console.log('dblclick', e.latlng, o.point_id, arguments);
          clearTimeout(timer);
          that.pluggable.sendData({
            position:e.latlng.lat+':'+e.latlng.lng,
            point:o.point_id,
            action:that.dd.name+'/marker'
          }, that.dd.url, that);
        });



        return m;

      },

      this._popup = function(p) {
        var o = {};

        for (var x in allowedPopupParams) {
          if (isAllowed(allowedPopupParams[x], p[x])) {
            o[x] = p[x];
          };
        };
        var popup = new L.Popup(o);

        const pos = toPosition(p.pos);
        if (!pos) return;
        popup.setLatLng(pos);//[51.5, -0.09]
        const content = popupContent(p);
        if (content !== null) popup.setContent(content);

        popup.openOn(that.map);
        return popup;

      },

      this._view = function(v) {
        // lat and lng, or the older x (latitude) and y (longitude)
        const o = {
          x: (typeof v.lat == 'number') ? v.lat : v.x,
          y: (typeof v.lng == 'number') ? v.lng : v.y,
          z: v.z
        };
        if ((typeof o.x == 'number') && (typeof o.y == 'number') && (typeof o.z == 'number')) {
          that.map.setView([o.x, o.y], o.z);
          return;

        };

        if ((typeof o.x == 'number') && (typeof o.y == 'number')) {
          var latlng = new L.LatLng(o.x, o.y);
          that.map.panTo(latlng);//[51.5, -0.09]
          //console.log(o.x,o.y);
        };
        if (typeof o.z == 'number') {
          setTimeout(function(){
            if (that.map) that.map.setZoom(o.z);
          }, 500);
        };

      },

      this._addButton = function() {
        L.Control.Button = L.Control.extend({
            onAdd: function(map) {
                var img = L.DomUtil.create('img');
                img.src = '/img/icons/ball.png';
                img.style.width = '30px';
                img.style.cursor = 'pointer';
                $(img).on('mouseover', function(e){
                  //console.log('MOVER', e);
                });

                $(img).on('click', function(){
                  //console.log('CLICK', that.map.getBounds());
                });
                return img;
            },

            onRemove: function(map) {
                // Nothing to do here
            }
        });

        L.control.Button = function(opts) {
            return new L.Control.Button(opts);
        }

        L.control.Button({ position: 'bottomleft' }).addTo(that.map);
      },

      this._onchange = function(ev) {

        var o = {};
        var ll = that.map.getCenter();
        o.x = ll.lng;
        o.y = ll.lat;
        o.z = that.map.getZoom();
        var s = '['+o.y+':'+o.x+':'+o.z+']';
        //console.log('LEAFLET',s, that.map.getBounds());

      },


      this._ondblclick = function(ev) {

        //console.log('DBL',ev.latlng, that.map.getBounds());
          that.pluggable.sendData({
            lat:ev.latlng.lat,
            lon:ev.latlng.lng,
            zoom: that.map.getZoom(),
            action:that.dd.name+'/dblclick'
          }, that.dd.url, that);
      },

      this.init=function() {
        L.Icon.Default.mergeOptions(markerPictures);
        L.Icon.Default.imagePath = '';

        that.CustomMarker = L.Marker.extend({
           options: {
              point_id: '',
              popup: null
           }
        });

        that.dd.attribution = $(that.element).html();
        $(that.element).html('');

        if (typeof that.dd.icon == 'string') this._addIcon('default', that.dd.icon);

        let view = [51.505, -0.09];let zoom = 13;let popup = null;
        if (typeof that.dd.view == 'string') {
           view = that.dd.view.split(':');
           if ((typeof view == 'object')&&(view.length == 2)) {
             view[0] = parseFloat(view[0]);
             view[1] = parseFloat(view[1]);
           }
           if ((typeof view == 'object')&&(view.length == 3)) {
             view[0] = parseFloat(view[0]);
             view[1] = parseFloat(view[1]);
             zoom = parseInt(view[2]);
             delete view[2];
           }
        };
        if ((typeof that.dd.zoom == 'string')||(typeof that.dd.zoom == 'number')) {
           zoom = parseInt(that.dd.zoom);
        };
        if (typeof that.dd.popup == 'string') {
           popup = that.dd.popup.split(':');
        };
        //console.log(typeof that.dd.popup);
        that.map = new L.Map(that.element).setView(view, zoom);

        if ((popup) && (typeof popup == 'object')&&(popup.length == 2)) {
          let o = {
            pos:[parseFloat(popup[0]), parseFloat(popup[1])]
          };
          for (var x in allowedPopupParams) {
            var xx = x.toLowerCase();
            //console.log('popup_'+xx);
            if (typeof that.dd['popup_'+xx] == allowedPopupParams[x]) {
              o[x] = that.dd['popup_'+xx];
            };
          };
          // data-popup_txt (or the older data-popup_content) and data-popup_html
          o.txt = (typeof that.dd['popup_txt'] != 'undefined') ? that.dd['popup_txt'] : that.dd['popup_content'];
          if (typeof o.txt == 'number') o.txt = String(o.txt);
          o.html = that.dd['popup_html'];
          //console.log(that.dd);

          //console.log('POPUP', o);
          that._popup(o);
        }

        //that._addButton();

        //var marker = L.marker([51.5, -0.09]).addTo(that.map);
        //marker.bindPopup("<b>Hello world!</b><br>I am a popup.").openPopup();

        //this._popup();

        this._tileLayer();

        that.map.on('moveend', that._onchange);
        that.map.on('zoomend', that._onchange);
        that.map.on('dblclick', that._ondblclick);

        this.disableInteraction();
        that.map.on('click', function(e) {
          that.enableInteraction();
        });

        $(that.element).on('mouseout', function(e) {
          //console.log('out');
          //that.disableInteraction();
        });

        //$(window).scroll(function() {
        //   that.disableInteraction();
        //});
        $(window).on('scroll', that._onscroll);

        inited = true;
      },
      this._init_();
    }

    $.waxxx(pluginName, _search, Instance, _api);


})( jQuery, window, document );
/*--*/
//# sourceURL: /js/jam/boilerplate/plugin.js
