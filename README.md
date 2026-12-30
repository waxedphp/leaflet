# Leaflet maps for WaxedPHP

Interactive maps in your [WaxedPHP](https://github.com/waxedphp/waxedphp) application, with [Leaflet](https://leafletjs.com/) 1.9.4. You write the markers and popups in PHP.

- **Markers** with popups, your own icons and groups
- **Clicks** on the map and markers are sent to your PHP
- **Safe texts:** names from users are shown as plain text
- **Doesn't catch the page while scrolling:** the map moves only after a click on it

## Install

```bash
composer require waxedphp/leaflet
vendor/bin/wax --install=leaflet
```

The second command installs Leaflet from npm.

## Your first map

Add the plugin to your page:

```php
$waxed->plugin->uses('base', 'leaflet')->inMethod(__CLASS__, __FUNCTION__);
```

Put the map in your template. It must have a height:

```html
<div class="waxed-leaflet"
  data-name="map"
  data-tiles="https://tile.openstreetmap.org/[z]/[x]/[y].png"
  data-max-zoom="19"
  style="height: 400px"
>
  © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors
</div>
```

Fill it from PHP:

```php
use Waxedphp\Leaflet\Setter as Leaflet;

$map = new Leaflet($waxed);
$map->setView(48.1430, 17.1050, 14)
  ->addMarker(48.1421, 17.1000, 'The castle')
  ->addMarker(48.1439, 17.1097, 'The old town');

$waxed->pick('main')->display(['map' => $map->value()], 'template');
```

The key `map` must be the same as `data-name`. Positions are always **latitude first, then longitude**.

## Map pictures

The map is made of small pictures, called tiles, from a server that you choose in `data-tiles`. Write `[z]`, `[x]` and `[y]` where the server expects the zoom and position.

The text inside the element is shown in the corner of the map. Map providers usually require it, so don't remove it.

The OpenStreetMap server is free, but it has [rules](https://operations.osmfoundation.org/policies/tiles/). For a page with many visitors, choose another provider.

## HTML attributes

| Attribute | Example | What it does |
|---|---|---|
| `data-name` | `map` | Name of the data from PHP |
| `data-tiles` | see above | Address of the tiles |
| `data-max-zoom` | `19` | The closest zoom |
| `data-view` | `48.143:17.105:14` | Position and zoom at the start |
| `data-url` | `/map/click` | Where clicks are sent. Without it, to the current page |

## PHP methods

| Method | What it does |
|---|---|
| `setView($lat, $lng, $zoom)` | Moves the map |
| `addMarker($lat, $lng, $text, $options)` | Adds a marker. The text is shown after a click |
| `addIcon($name, $url, $options)` | Adds an icon for markers |
| `setPopup($lat, $lng, $text, $options)` | Opens a popup without a marker |
| `openMarkerPopup($point_id, $group)` | Opens the popup of a marker. The group is optional |
| `value()` | Returns the data for `display()` |

### Marker options

```php
$map->addIcon('home', '/img/home.png', ['iconSize' => [32, 32], 'iconAnchor' => [16, 32]])
  ->addMarker(48.1421, 17.1000, 'The castle', [
    'icon' => 'home',
    'group' => 'sights',
    'point_id' => 7,
  ])
  ->openMarkerPopup(7);
```

| Option | What it does |
|---|---|
| `icon` | Name of an icon from `addIcon()` |
| `group` | Name of a group, so you can show or remove its markers together |
| `point_id` | Your number or name of the marker. You get it back after a click |
| `zIndex` | A marker with a higher number is above the others |
| `html` | HTML for the popup, instead of the text |

`iconAnchor` is the point of the picture that touches the position on the map. More options for icons are in the [Leaflet documentation](https://leafletjs.com/reference.html#icon).

### Popup options

```php
$map->setPopup(48.1390, 17.1050, 'We are here', ['maxWidth' => 200, 'closeButton' => false]);
```

You can use most [Leaflet popup options](https://leafletjs.com/reference.html#popup), for example `maxWidth`, `offset`, `autoClose` or `className`.

## Text or HTML

Texts of markers and popups are shown as plain text, so they are safe for texts from users. For bold text or links, use `html`:

```php
$map->addMarker(48.1421, 17.1000, '', ['html' => '<b>The castle</b>']);
```

**Never put texts from users into `html`.** They could run their own JavaScript on your page.

## Clicks

The map sends these to your PHP with POST, here for `data-name="map"`:

| What the visitor does | `action` | Other data |
|---|---|---|
| Clicks a marker | `map/marker/click` | `point`, `position` |
| Double-clicks a marker | `map/marker` | `point`, `position` |
| Double-clicks the map | `map/dblclick` | `lat`, `lon`, `zoom` |

`point` is the `point_id` of the marker, and `position` looks like `48.1421:17.1`.

```php
if (($_POST['action'] ?? '') === 'map/marker/click') {
  $id = (int) ($_POST['point'] ?? 0);
}
```

These values come from the browser, so check them like any other data from a form.

## Change the map later

New markers are added to those already on the map. Two more keys help with this:

| Key | Value | What it does |
|---|---|---|
| `clearMarkers` | `true` or a group | Removes all markers, or one group |
| `focus` | `true` or a group | Moves the map so that all the markers, or the group, are visible. It needs at least two |

Add them to the result of `value()`:

```php
$map->addMarker(48.1486, 17.1077, 'The palace', ['group' => 'sights'])
  ->addMarker(48.1385, 17.1045, 'The bridge', ['group' => 'sights']);

$data = $map->value();
$data['clearMarkers'] = 'sights';   // first remove the old ones
$data['focus'] = 'sights';          // then show the new ones
```

## Good to know

- Before you deploy, run `vendor/bin/wax --compile`. Do it again after every update.
- With a Content Security Policy, allow your tile server and `data:` in `img-src`. The standard marker is a `data:` picture.
- **Update from 0.3.0:** HTML in `txt` is now shown as text. Use `html` instead.

## License

BSD-2-Clause. Leaflet is made by Volodymyr Agafonkin and its contributors.
