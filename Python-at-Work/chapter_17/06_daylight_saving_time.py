from datetime import datetime
from zoneinfo import ZoneInfo

uk = ZoneInfo("Europe/London")
winter = datetime(2026, 3, 2, 9, 0, tzinfo=uk)
summer = datetime(2026, 7, 2, 9, 0, tzinfo=uk)
print(winter.utcoffset(), summer.utcoffset())

before = datetime(2026, 3, 28, 12, 0, tzinfo=uk)
after = datetime(2026, 3, 29, 12, 0, tzinfo=uk)
print(after - before)
print(after.astimezone(ZoneInfo("UTC"))
      - before.astimezone(ZoneInfo("UTC")))
