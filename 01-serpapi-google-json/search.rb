require "dotenv/load"
require "serpapi"

client = SerpApi::Client.new(
    engine: "google",
    api_key: ENV["SERPAPI_KEY"])

results = client.search(q: "best laptop under 50000", hl: "en", gl: "in")

results[:organic_results].first(5).each do |r|
    puts "#{r[:position]}. #{r[:title]}"
    puts " #{r[:link]}"
    
end