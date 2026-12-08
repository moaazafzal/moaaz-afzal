"""Plays the real Bingo game without a window and saves a mid-game picture (needs pygame).

    python bingo_shot.py /path/to/bingo-ai-project out.png    then: cwebp -lossless out.png -o raw/bingo.webp
"""
import os, sys, random
os.environ["SDL_VIDEODRIVER"]="dummy"; os.environ["SDL_AUDIODRIVER"]="dummy"
sys.path.insert(0, sys.argv[1])
import pygame
from bingo import Bingo
random.seed(11)
g = Bingo(); g.initialize_game()
cells = [(r,c) for r in range(5) for c in range(5)]; random.shuffle(cells)
for r,c in cells: g.handle_cell_click(g.player_cell_rects[r][c].center)
if not g.player_turn: g.ai_take_turn(); g.player_turn = True
order = cells[:]; random.shuffle(order)
g.ai_board_visible = True
for r,c in order:
    if g.game_over or (g.ai_completed_lines_count + g.player_completed_lines_count) >= 4: break
    g.handle_cell_click(g.player_cell_rects[r][c].center)
g.draw(); pygame.image.save(g.screen, sys.argv[2]); print(g.width, g.height, g.player_completed_lines_count, g.ai_completed_lines_count, g.game_over)
