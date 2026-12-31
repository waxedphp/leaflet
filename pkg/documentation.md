# Leaflet

Maps with [Leaflet](https://leafletjs.com/) 1.9.4.

### HTML:

```html
<div class="waxed-leaflet"
  data-name="payload1"
  data-tiles="https://tile.openstreetmap.org/[z]/[x]/[y].png"
  data-max-zoom="19"
  style="height: 400px;width: 600px;"
>
  © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors
</div>
```

The text inside the element is the attribution, shown in the corner of the map.

### PHP:

```php
use Waxedphp\Leaflet\Setter as Leaflet;

$map = new Leaflet($waxed);
$map->addIcon('home', '/img/home.png', ['iconSize' => [32, 32]])
  ->addMarker(48.1421, 17.1000, 'The castle.')
  ->addMarker(48.1439, 17.1097, 'The old town.', ['point_id' => 7, 'icon' => 'home'])
  ->setPopup(48.1390, 17.1050, 'I am a lonesome popup.', ['maxWidth' => 200])
  ->setView(48.1430, 17.1050, 14);

$waxed->pick('main')->display(['payload1' => $map->value()], 'template');
```

Positions are always latitude first, then longitude.

### Text or HTML

The text of markers and popups is shown as plain text, so it is safe for texts from users.
For bold text or links, use `html`. **Never put texts from users there:**

```php
$map->addMarker(48.1421, 17.1000, '', ['html' => '<b>The castle</b>']);
```

### Clicks

| Action | What your application receives in `action` |
|---|---|
| Click on a marker | `payload1/marker/click` |
| Double click on a marker | `payload1/marker` |
| Double click on the map | `payload1/dblclick` |

For markers it also receives `point` (the `point_id`) and `position`.
